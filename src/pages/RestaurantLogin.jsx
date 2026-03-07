import React, { useState } from 'react';
import { Utensils, ArrowLeft, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import supabase from '../components/utils/supabase';

export default function RestaurantLogin() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Restaurant Login Data:', formData);
        // Add Supabase auth logic here later
    };

    const handleGoogleSignIn = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin
                }
            });
            if (error) throw error;
        } catch (error) {
            console.error('Error logging in with Google:', error.message);
        }
    };

    return (
        <div className="min-h-screen bg-brand-dark flex flex-col font-inter text-white selection:bg-brand-yellow/20 selection:text-brand-yellow">

            {/* Top Nav */}
            <nav className="w-full p-6 flex items-center justify-between border-b border-white/5 bg-brand-dark/50 backdrop-blur-md sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-brand-yellow transition-colors group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium hidden sm:inline">Back to Home</span>
                </Link>
                <Link to="/" className="flex items-center gap-2 font-outfit text-2xl font-extrabold tracking-tight">
                    <Utensils className="text-brand-orange" size={28} />
                    E<span className="text-brand-orange">Table</span>
                    <span className="text-sm font-medium text-brand-yellow ml-2 px-2 py-0.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 hidden sm:inline-block">Partner Portal</span>
                </Link>
                <div className="text-sm text-gray-400 hidden md:block">
                    Need help? <a href="#" className="text-brand-yellow hover:underline">Contact Support</a>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center p-4 md:p-8">
                <div className="w-full max-w-md bg-[#1A1A1A] rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-500 text-brand-dark">

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-outfit font-bold mb-2 text-white">Partner Sign In</h1>
                        <p className="text-gray-400 text-sm">Access your restaurant dashboard.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Email Input */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                <Mail size={18} />
                            </div>
                            <input
                                type="email"
                                required
                                placeholder="Business Email"
                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm text-white"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                <Lock size={18} />
                            </div>
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm text-white"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        <div className="flex justify-end -mt-2">
                            <a href="#" className="text-sm font-medium text-brand-yellow hover:underline">Forgot password?</a>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="w-full bg-brand-yellow text-brand-dark py-4 rounded-xl text-md font-bold mt-4 shadow-lg shadow-brand-yellow/20 hover:bg-white transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                            Sign In
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-8">
                        <div className="h-px bg-white/10 flex-1"></div>
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Or continue with</span>
                        <div className="h-px bg-white/10 flex-1"></div>
                    </div>

                    {/* Google Sign In Button */}
                    <button
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-3 bg-[#222] border border-white/10 py-3.5 rounded-xl text-white font-semibold hover:bg-[#2A2A2A] hover:border-white/20 transition-all active:scale-[0.98]"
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

                    <p className="text-center mt-8 text-gray-400 text-sm">
                        Don't have a partner account? <Link to="/register-partner" className="text-brand-yellow font-bold hover:underline">Apply Now</Link>
                    </p>

                </div>
            </main>

        </div>
    );
}
