import React, { useState } from 'react';
import { Utensils, ArrowLeft, Mail, Lock, User as UserIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../components/utils/supabase';

export default function DinerRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            // 1. Sign up the user in Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    emailRedirectTo: `${window.location.origin}/diner-dashboard`,
                    data: {
                        role: 'diner',
                        full_name: formData.fullName,
                    }
                }
            });

            if (authError) throw authError;

            // 2. Insert the customer into the 'customers' table
            // We NO LONGER insert manually from the frontend.
            // A Supabase Database Trigger `handle_new_user` will automatically 
            // securely insert the user into the `customers` table, bypassing RLS.

            if (authData?.session) {
                // If Email Confirmations are OFF, session exists.
                setMessage('Registration successful! Redirecting...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                // If Email Confirmations are ON, session is null until they verify.
                navigate('/verify-email');
            }

        } catch (error) {
            console.error('Error during registration:', error.message);
            setMessage('Failed to register: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/dashboard`
                }
            });
            if (error) throw error;
        } catch (error) {
            console.error('Error logging in with Google:', error.message);
        }
    };

    return (
        <div className="min-h-screen bg-brand-cream flex flex-col font-inter text-brand-dark selection:bg-brand-orange/20 selection:text-brand-orange">

            {/* Top Nav */}
            <nav className="w-full p-6 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-brand-orange transition-colors group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Home</span>
                </Link>
                <Link to="/" className="flex items-center gap-2 font-outfit text-2xl font-extrabold tracking-tight">
                    <Utensils className="text-brand-orange" size={28} />
                    E<span className="text-brand-orange">Table</span>
                </Link>
            </nav>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 animate-in fade-in slide-in-from-bottom-8 duration-500">

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-outfit font-bold mb-2">Create Diner Account</h1>
                        <p className="text-brand-text">Never wait for a table again.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Full Name Input */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-orange transition-colors">
                                <UserIcon size={20} />
                            </div>
                            <input
                                type="text"
                                required
                                placeholder="Full Name"
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder:text-gray-400 font-medium"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            />
                        </div>

                        {/* Email Input */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-orange transition-colors">
                                <Mail size={20} />
                            </div>
                            <input
                                type="email"
                                required
                                placeholder="Email Address"
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder:text-gray-400 font-medium"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-orange transition-colors">
                                <Lock size={20} />
                            </div>
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder:text-gray-400 font-medium"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        {message && (
                            <div className={`p-4 rounded-xl text-sm font-medium ${message.includes('Failed') ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-green-500/10 text-green-600 border border-green-500/20'}`}>
                                {message}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 text-lg font-semibold mt-2 flex justify-center shadow-lg shadow-brand-orange/20 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-8">
                        <div className="h-px bg-gray-200 flex-1"></div>
                        <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Or continue with</span>
                        <div className="h-px bg-gray-200 flex-1"></div>
                    </div>

                    {/* Google Sign In Button */}
                    <button
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 py-3.5 rounded-xl text-brand-dark font-semibold hover:bg-gray-50 hover:border-gray-200 transition-all active:scale-[0.98]"
                    >
                        <svg viewBox="0 0 24 24" className="w-6 h-6">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            <path d="M1 1h22v22H1z" fill="none" />
                        </svg>
                        Google
                    </button>

                    <p className="text-center mt-8 text-brand-text text-sm">
                        Already have an account? <Link to="/login" className="text-brand-orange font-semibold hover:underline">Log in</Link>
                    </p>

                </div>
            </main>

        </div>
    );
}
