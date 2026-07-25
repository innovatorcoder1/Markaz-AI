import React, { createContext, useState, useEffect, useContext } from "react";
import { useAuth } from "./AuthContext";

export const ChatContext = createContext();

export function ChatProvider({ children }) {
    const { user } = useAuth();
    const [chats, setChats] = useState([]);
    const [currentChatId, setCurrentChatId] = useState(null);
    const [loading, setLoading] = useState(false);

    // Initial load from localStorage ONLY if user?.email changes
    useEffect(() => {
        if (user?.email) {
            const saved = localStorage.getItem("chatHistory");
            if (saved) setChats(JSON.parse(saved));
            fetchHistory();
        } else if (!user) {
            setChats([]);
            setCurrentChatId(null);
        }
    }, [user?.email]);

    // Persist to localStorage whenever chats or email change
    useEffect(() => {
        if (user?.email && chats.length > 0) {
            localStorage.setItem("chatHistory", JSON.stringify(chats));
        }
    }, [chats, user?.email]);

    const HISTORY_WEBHOOK = "https://n8n.srv1196219.hstgr.cloud/webhook/History";

    const fetchHistory = async (type = 'get_history', chatId = null) => {
        setLoading(true);
        try {
            const bodyData = {
                email: user.email,
                type: type
            };

            if (chatId) {
                bodyData.chatid = chatId;
            }

            const response = await fetch(HISTORY_WEBHOOK, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bodyData)
            });

            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    // Group by chatid
                    const grouped = data.reduce((acc, turn) => {
                        // Handle potential variations in field names
                        const chatid = turn.chatId || turn.chatid;
                        const usermessage = turn.user_message || turn.usermessage;
                        const bot_reply = turn.bot_reply;
                        const timestamp = turn.timestamp || turn.timestemp;

                        if (!chatid) return acc;

                        if (!acc[chatid]) {
                            acc[chatid] = {
                                id: chatid,
                                title: usermessage ? (usermessage.substring(0, 30) + (usermessage.length > 30 ? "..." : "")) : "Untitled Chat",
                                messages: [],
                                lastTimestamp: timestamp
                            };
                        }

                        // Push user and bot messages if they exist
                        if (usermessage) {
                            acc[chatid].messages.push({ role: 'user', content: usermessage, timestamp: timestamp });
                        }
                        if (bot_reply) {
                            acc[chatid].messages.push({ role: 'assistant', content: bot_reply, timestamp: timestamp });
                        }

                        // Update last timestamp for sorting
                        if (new Date(timestamp) > new Date(acc[chatid].lastTimestamp)) {
                            acc[chatid].lastTimestamp = timestamp;
                        }

                        return acc;
                    }, {});

                    // Sort by timestamp (latest first)
                    const sortedChats = Object.values(grouped).sort((a, b) =>
                        new Date(b.lastTimestamp) - new Date(a.lastTimestamp)
                    );

                    setChats(sortedChats);
                }
            }
        } catch (error) {
            console.error("Error fetching chat history from webhook:", error);
        } finally {
            setLoading(false);
        }
    };

    const saveChatTurn = async (chatId, userMessage, botReply) => {
        if (!user?.email) return;
        try {
            await fetch(HISTORY_WEBHOOK, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chatid: chatId,
                    email: user.email,
                    usermessage: userMessage,
                    bot_reply: botReply,
                    timestemp: new Date().toISOString(),
                    type: 'store_history'
                })
            });
        } catch (error) {
            console.error("Error saving chat turn to webhook:", error);
        }
    };

    // saveToWebhook removed in favor of saveChatTurn for granular storage
    const saveToWebhook = async (updatedChats) => {
        // Redundant with new granular requirement
    };

    const addMessage = (chatId, message) => {
        setChats(prev => {
            const existingChatIndex = prev.findIndex(chat => String(chat.id) === String(chatId));

            if (existingChatIndex === -1) {
                // If the chat doesn't exist yet (handled race condition for new chats), create it
                const newChat = {
                    id: chatId,
                    title: message.role === 'user' ? (message.content.substring(0, 30) + (message.content.length > 30 ? "..." : "")) : "New Chat",
                    messages: [message],
                    lastTimestamp: new Date().toISOString()
                };
                return [newChat, ...prev];
            }

            const newChats = [...prev];
            newChats[existingChatIndex] = {
                ...newChats[existingChatIndex],
                messages: [...newChats[existingChatIndex].messages, message]
            };

            // Update title if this is the first user message in an existing "New Chat"
            if (message.role === 'user' && newChats[existingChatIndex].messages.length === 1 && newChats[existingChatIndex].title === "New Chat") {
                newChats[existingChatIndex].title = message.content.substring(0, 30) + (message.content.length > 30 ? "..." : "");
            }
            return newChats;
        });
    };

    const updateLastMessage = (chatId, content) => {
        setChats(prev => prev.map(chat => {
            if (chat.id === chatId) {
                const messages = [...chat.messages];
                if (messages.length > 0) {
                    messages[messages.length - 1] = { ...messages[messages.length - 1], content };
                }
                return { ...chat, messages };
            }
            return chat;
        }));
    };

    const finalizeChat = (chatId) => {
        // No-op for now as saveChatTurn handles the sync
    };

    const createNewChat = (title = "New Chat", customId = null) => {
        const newChat = { id: customId || Date.now(), title, messages: [] };
        setChats(prev => [newChat, ...prev]);
        setCurrentChatId(newChat.id);
    };

    const deleteChat = (chatId) => {
        setChats(prev => prev.filter(chat => chat.id !== chatId));
        if (currentChatId === chatId) {
            setCurrentChatId(null);
        }
    };

    const updateChatTitle = (chatId, newTitle) => {
        setChats(prev => prev.map(chat =>
            chat.id === chatId ? { ...chat, title: newTitle } : chat
        ));
    };

    const truncateChat = (chatId, index) => {
        setChats(prev => prev.map(chat =>
            chat.id === chatId ? { ...chat, messages: chat.messages.slice(0, index) } : chat
        ));
    };

    const shareChat = (chatId) => {
        const chat = chats.find(c => c.id === chatId);
        if (!chat) return false;

        const content = chat.messages.map(m => `${m.role === 'user' ? 'User' : 'AI'}: ${m.content}`).join('\n\n');
        navigator.clipboard.writeText(content);
        return true;
    };

    return (
        <ChatContext.Provider value={{
            chats,
            currentChatId,
            setCurrentChatId,
            addMessage,
            updateLastMessage,
            finalizeChat,
            saveChatTurn,
            createNewChat,
            deleteChat,
            updateChatTitle,
            shareChat,
            truncateChat,
            loading
        }}>
            {children}
        </ChatContext.Provider>
    );
}

export const useChat = () => useContext(ChatContext);
