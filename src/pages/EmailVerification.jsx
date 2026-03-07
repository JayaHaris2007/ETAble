import React, { useEffect } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../components/utils/supabase';

export default function EmailVerification() {
    const navigate = useNavigate();

    useEffect(() => {
        // Function to check where to route the user
        const redirectBasedOnRole = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                const role = session.user.user_metadata?.role;
                if (role === 'restaurant') {
                    navigate('/register-partner'); // Complete step 2
                } else {
                    navigate('/dashboard'); // Go to diner dashboard
                }
            }
        };

        // Check immediately in case they are already verified
        redirectBasedOnRole();

        // Listen for changes (e.g., they click the email link in another tab)
        const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN' && session) {
                redirectBasedOnRole();
            }
        });

        return () => authListener.subscription.unsubscribe();
    }, [navigate]);

    return (
        <div className="min-h-screen bg-brand-cream flex flex-col font-inter text-brand-dark selection:bg-brand-orange/20 selection:text-brand-orange items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 text-center animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail size={40} className="text-brand-orange" />
                </div>

                <h1 className="text-3xl font-outfit font-bold mb-4">Check your email</h1>

                <p className="text-brand-text mb-8 leading-relaxed">
                    We've sent a verification link to your email address. Please check your inbox and click the link to verify your account and continue.
                </p>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-500 mb-8 text-left">
                    <p className="font-semibold text-gray-700 mb-1">Didn't receive the email?</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Check your spam or junk folder.</li>
                        <li>Verify that you entered the correct email address.</li>
                        <li>Wait a few minutes, sometimes emails are delayed.</li>
                    </ul>
                </div>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-brand-orange/80 transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
