import React, { useState, useEffect, useRef } from 'react';
import { Phone, PhoneOff, Mic, MicOff, X, Activity } from 'lucide-react';
import aiPersona from '../assets/ai-woman.png';
import { useAuth } from '../context/AuthContext';

const VoiceAssistant = ({ isOpen, onClose }) => {
    const { checkCredits } = useAuth();
    const [status, setStatus] = useState('idle'); // idle, connecting, connected, error
    const [isMuted, setIsMuted] = useState(false);
    const [error, setError] = useState(null);

    const [volume, setVolume] = useState(0);

    const peerConnectionRef = useRef(null);
    const localStreamRef = useRef(null);
    const audioElementRef = useRef(null);
    const dataChannelRef = useRef(null);
    const audioContextRef = useRef(null);
    const analyserRef = useRef(null);

    const WEBHOOK_URL = "https://n8n.srv1196219.hstgr.cloud/webhook/openai-session";

    useEffect(() => {
        // Cleanup on modal close
        if (!isOpen) {
            handleEndCall(true);
        }
    }, [isOpen]);

    // Real-time voice detection
    useEffect(() => {
        if (status === 'connected' && localStreamRef.current) {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            const source = audioContext.createMediaStreamSource(localStreamRef.current);
            source.connect(analyser);
            analyser.fftSize = 256;

            audioContextRef.current = audioContext;
            analyserRef.current = analyser;

            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            const updateVolume = () => {
                if (!analyserRef.current) return;
                analyserRef.current.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < bufferLength; i++) {
                    sum += dataArray[i];
                }
                const average = sum / bufferLength;
                setVolume(average);
                requestAnimationFrame(updateVolume);
            };

            updateVolume();

            return () => {
                if (audioContextRef.current) {
                    audioContextRef.current.close();
                }
            };
        } else {
            setVolume(0);
        }
    }, [status]);

    const handleStartCall = async () => {
        try {
            setStatus('connecting');
            setError(null);
            setIsMuted(false);

            // 1. Get Ephemeral Token from n8n
            console.log("Fetching session token from:", WEBHOOK_URL);
            const tokenResponse = await fetch(WEBHOOK_URL, { method: "POST" });
            if (!tokenResponse.ok) throw new Error("Failed to get session token");
            const data = await tokenResponse.json();
            const EPHEMERAL_KEY = data.client_secret.value;

            // 2. Initialize Peer Connection
            const pc = new RTCPeerConnection();
            peerConnectionRef.current = pc;

            // 3. Setup Audio Element for incoming AI voice
            const audioEl = document.createElement("audio");
            audioEl.autoplay = true;
            audioElementRef.current = audioEl;

            pc.ontrack = (e) => {
                audioEl.srcObject = e.streams[0];
            };

            // 4. Access Microphone
            const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
            localStreamRef.current = ms;
            ms.getTracks().forEach(track => pc.addTrack(track, ms));

            // 5. Setup Data Channel for session updates (config)
            const dc = pc.createDataChannel("oai-events");
            dataChannelRef.current = dc;

            dc.onopen = () => {
                console.log("Data channel opened");
                // Configure Session (VAD etc)
                const sessionUpdate = {
                    type: 'session.update',
                    session: {
                        turn_detection: {
                            type: 'server_vad',
                            threshold: 0.5,
                            silence_duration_ms: 500,
                        },
                        input_audio_transcription: { model: "whisper-1" }
                    }
                };
                dc.send(JSON.stringify(sessionUpdate));
                setStatus('connected');
            };

            // 6. WebRTC Handshake (SDP Exchange)
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);

            const baseUrl = "https://api.openai.com/v1/realtime";
            const model = "gpt-4o-realtime-preview-2024-10-01";
            const sdpResponse = await fetch(`${baseUrl}?model=${model}`, {
                method: "POST",
                body: offer.sdp,
                headers: {
                    Authorization: `Bearer ${EPHEMERAL_KEY}`,
                    "Content-Type": "application/sdp"
                },
            });

            if (!sdpResponse.ok) throw new Error("SDP Handshake failed");
            const answer = {
                type: "answer",
                sdp: await sdpResponse.text(),
            };
            await pc.setRemoteDescription(answer);

        } catch (err) {
            console.error("Calling Error:", err);
            setStatus('error');
            setError(err.message);
            // Cleanup on error
            handleEndCall(false);
        }
    };

    const handleEndCall = (isClosingModal = false) => {
        if (peerConnectionRef.current) {
            peerConnectionRef.current.close();
        }
        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach(track => track.stop());
        }

        peerConnectionRef.current = null;
        localStreamRef.current = null;

        if (!isClosingModal) {
            setStatus('idle');
            setIsMuted(false);
            // Refresh credits after session
            checkCredits();
        }
    };

    const toggleMute = () => {
        if (localStreamRef.current) {
            const audioTrack = localStreamRef.current.getAudioTracks()[0];
            audioTrack.enabled = !audioTrack.enabled;
            setIsMuted(!audioTrack.enabled);
        }
    };

    const handleClose = () => {
        handleEndCall(true);
        onClose();
    };

    if (!isOpen) return null;

    const isSessionActive = status === 'connecting' || status === 'connected';

    return (
        <div style={overlayStyle}>
            <div style={modalStyle} className="va-modal">
                <button style={closeButtonStyle} onClick={handleClose} className="va-close-btn">
                    <X size={20} />
                </button>

                <div style={headerStyle}>
                    <h2 style={titleStyle} className="va-title">AI Voice Assistant</h2>
                    <p style={statusStyle}>
                        {status === 'idle' && 'Ready for a real-time conversation'}
                        {status === 'connecting' && 'Establishing Secure Connection...'}
                        {status === 'connected' && 'Live Session Active'}
                        {status === 'error' && `Error: ${error}`}
                    </p>
                </div>

                <div style={visualizerContainerStyle}>
                    <div
                        style={personaContainerStyle}
                        className="va-persona-container"
                    >
                        <img
                            src={aiPersona}
                            alt="AI Assistant"
                            style={{
                                ...personaImageStyle,
                                filter: isMuted ? 'grayscale(0.5) brightness(0.8)' : 'none',
                                borderColor: isMuted ? '#ef4444' : 'var(--primary-accent)'
                            }}
                        />

                        {/* Voice Reactivity Overlay */}
                        {status === 'connected' && !isMuted && (
                            <div style={{
                                ...voiceWaveOverlayStyle,
                                opacity: 0.1 + volume / 100,
                                transform: `scale(${1 + volume / 80})`
                            }} />
                        )}

                        {/* Status Badge */}
                        <div style={{
                            ...statusBadgeStyle,
                            backgroundColor: status === 'connected' ? (isMuted ? '#ef4444' : '#22c55e') : '#475569'
                        }}>
                            {status === 'connected' ? (isMuted ? 'MUTED' : 'LISTENING...') : 'READY'}
                        </div>
                    </div>
                </div>

                <div style={controlsStyle}>
                    {!isSessionActive ? (
                        <button
                            style={{ ...controlButtonStyle, backgroundColor: '#22c55e', width: '72px', height: '72px' }}
                            onClick={handleStartCall}
                            title="Start Call"
                            className="start-call-btn"
                        >
                            <Phone size={34} fill="white" />
                        </button>
                    ) : (
                        <>
                            <button
                                style={{ ...controlButtonStyle, backgroundColor: isMuted ? '#ef4444' : '#334155' }}
                                onClick={toggleMute}
                                title={isMuted ? "Unmute" : "Mute"}
                            >
                                {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                            </button>

                            <button
                                style={{ ...controlButtonStyle, backgroundColor: '#ef4444', width: '64px', height: '64px' }}
                                onClick={() => handleEndCall(false)}
                                title="End Call"
                            >
                                <PhoneOff size={32} />
                            </button>
                        </>
                    )}
                </div>

                <style>
                    {`
                        @keyframes ringPulse {
                            0% { transform: scale(1); opacity: 0.6; }
                            100% { transform: scale(2.5); opacity: 0; }
                        }
                        @keyframes float {
                            0%, 100% { transform: translateY(0) rotate(0deg); }
                            50% { transform: translateY(-20px) rotate(2deg); }
                        }
                        @keyframes turbulence {
                            0% { transform: scale(1) rotate(0deg); }
                            50% { transform: scale(1.2) rotate(180deg); }
                            100% { transform: scale(1) rotate(360deg); }
                        }
                        .start-call-btn {
                            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        }
                        .start-call-btn:hover {
                            transform: scale(1.1);
                            box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.4);
                        }
                        .va-close-btn:hover {
                            color: white !important;
                            transform: rotate(90deg);
                        }
                        @media (max-width: 600px) {
                            .va-modal {
                                width: 90% !important;
                                height: auto !important;
                                min-height: 500px !important;
                                padding: 30px 15px !important;
                            }
                            .va-persona-container {
                                width: 250px !important;
                                height: 250px !important;
                            }
                            .va-title {
                                font-size: 20px !important;
                            }
                            .va-start-btn {
                                width: 60px !important;
                                height: 60px !important;
                            }
                        }
                    `}
                </style>
            </div>
        </div>
    );
};

const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    backdropFilter: 'blur(8px)',
};

const modalStyle = {
    width: '400px',
    height: '580px',
    backgroundColor: '#0f172a',
    borderRadius: '32px',
    padding: '40px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    border: '1px solid #1e293b',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    userSelect: 'none',
};

const closeButtonStyle = {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
};

const headerStyle = {
    textAlign: 'center',
    marginBottom: '30px',
};

const titleStyle = {
    color: 'white',
    fontSize: '24px',
    fontWeight: '700',
    marginBottom: '8px',
};

const statusStyle = {
    color: '#94a3b8',
    fontSize: '14px',
    fontWeight: '500',
};

const visualizerContainerStyle = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '40px',
};

const personaContainerStyle = {
    position: 'relative',
    width: '350px',
    height: '350px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
};

const personaImageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '24px',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
};

const voiceWaveOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: '24px',
    background: 'radial-gradient(circle, rgba(21, 167, 224, 0.2) 0%, transparent 70%)',
    pointerEvents: 'none',
    border: '2px solid var(--primary-accent)',
    boxShadow: '0 0 40px var(--primary-accent)',
};

const statusBadgeStyle = {
    position: 'absolute',
    top: '20px',
    right: '20px',
    padding: '6px 14px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '1px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
};

const controlsStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
};

const controlButtonStyle = {
    border: 'none',
    borderRadius: '50%',
    width: '52px',
    height: '52px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
};

export default VoiceAssistant;
