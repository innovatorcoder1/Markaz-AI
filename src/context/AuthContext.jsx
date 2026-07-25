import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [credits, setCredits] = useState(null);
    const [loading, setLoading] = useState(true);

    const handleReferral = async (userId) => {
        const getCookie = (name) => {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2) return parts.pop().split(';').shift();
        };

        const ref = getCookie('markaz_ref');
        if (!ref) return;

        try {
            const referrerId = ref.split('_').pop();
            if (!referrerId || referrerId === userId) return;

            // 1. Record the individual referral for auditing/payouts
            // This assumes a 'referrals' table exists with referrer_id and referred_id
            const { error: refError } = await supabase.from('referrals').insert([
                { referrer_id: referrerId, referred_id: userId }
            ]);

            if (refError && refError.code !== '23505') { // Ignore unique constraint errors
                console.error('Error inserting referral record:', refError);
            }

            // 2. Increment stats for the referrer
            const { data: stats } = await supabase
                .from('affiliate_stats')
                .select('total_signups')
                .eq('user_id', referrerId)
                .maybeSingle();

            if (stats) {
                await supabase
                    .from('affiliate_stats')
                    .update({ total_signups: (stats.total_signups || 0) + 1 })
                    .eq('user_id', referrerId);
            }

            // 3. Clear the cookie
            document.cookie = "markaz_ref=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax";
            console.log('Referral processed for referrer:', referrerId);
        } catch (err) {
            console.error('Error in handleReferral:', err);
        }
    };

    const checkCredits = async (providedSession) => {
        console.log('🔄 checkCredits triggered...');
        try {
            let session = providedSession;
            if (!session) {
                const { data } = await supabase.auth.getSession();
                session = data?.session;
            }

            const currentUser = session?.user || user;
            if (!currentUser || !currentUser.email) {
                console.log('⚠️ No active user or email found for credit check. User state:', !!user, 'Session state:', !!session);
                return;
            }

            const url = 'https://n8n.srv1196219.hstgr.cloud/webhook/credits';
            console.log('📡 Calling credits webhook:', url, 'for email:', currentUser.email);

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': session?.access_token ? `Bearer ${session.access_token}` : '',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userId: currentUser.id,
                    email: currentUser.email,
                    action: 'check_credits',
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                const data = await response.json();
                console.log('✅ Credits response received:', JSON.stringify(data));

                // For debugging: show the user what we got
                // alert('Credits Data: ' + JSON.stringify(data));

                const dataObj = Array.isArray(data) ? data[0] : data;

                // Case-insensitive lookup for field names
                const getByCase = (obj, target) => {
                    const key = Object.keys(obj).find(k => k.toLowerCase() === target.toLowerCase());
                    return key ? obj[key] : undefined;
                };

                const creditsVal =
                    getByCase(dataObj, 'credits_remaining') ??
                    getByCase(dataObj, 'credits') ??
                    getByCase(dataObj, 'remaining_credits') ??
                    getByCase(dataObj, 'available_credits');

                if (creditsVal !== undefined && creditsVal !== null) {
                    const finalCredits = Number(creditsVal);
                    if (!isNaN(finalCredits)) {
                        console.log('💰 Credits synchronized:', finalCredits);
                        setCredits(finalCredits);
                    } else {
                        console.warn('⚠️ Credits value is not a number:', creditsVal);
                    }
                } else {
                    console.warn('❓ Missing credits field. available keys:', Object.keys(dataObj));
                }
            } else {
                console.error('❌ Credits webhook error status:', response.status);
            }
        } catch (error) {
            console.error('❌ Network failure in checkCredits:', error);
        }
    };

    useEffect(() => {
        // 1. Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                const userData = {
                    id: session.user.id,
                    email: session.user.email,
                    name: session.user.user_metadata?.full_name || session.user.email.split('@')[0],
                    plan: session.user.user_metadata?.plan || localStorage.getItem('userPlan') || 'free'
                };
                setUser(userData);
                checkCredits(session);
                handleReferral(session.user.id);
            }
            setLoading(false);
        });

        // 2. Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log('Supabase Auth Event:', event, 'Session present:', !!session);
            if (session) {
                setUser({
                    id: session.user.id,
                    email: session.user.email,
                    name: session.user.user_metadata?.full_name || session.user.email.split('@')[0],
                    plan: session.user.user_metadata?.plan || localStorage.getItem('userPlan') || 'free'
                });
                console.log('User state updated in AuthContext');
                checkCredits(session);
                handleReferral(session.user.id);
            } else {
                console.log('No session, clearing user state');
                setUser(null);
                setCredits(null);
            }
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const updatePlan = (newPlan) => {
        if (!user) return;
        const planValue = typeof newPlan === 'string' ? newPlan.toLowerCase() : 'free';
        localStorage.setItem('userPlan', planValue);
        setUser(prev => ({ ...prev, plan: planValue }));
        console.log('Plan updated to:', planValue);
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setCredits(null);
    };

    return (
        <AuthContext.Provider value={{ user, credits, setCredits, checkCredits, logout, updatePlan, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
