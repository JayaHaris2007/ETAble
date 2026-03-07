import React, { useState } from 'react';
import { Utensils, ArrowLeft, Store as StoreIcon, MapPin, User, Phone, Briefcase, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../components/utils/supabase';

export default function RestaurantRegister() {
    const navigate = useNavigate();

    // Step 1: Auth (Email/Pass or Google)
    // Step 2: Business Details
    const [step, setStep] = useState(1);
    const [authUserId, setAuthUserId] = useState(null);

    const [formData, setFormData] = useState({
        restaurantName: '',
        address: '',
        ownerName: '',
        contactNumber: '',
        restaurantType: '',
        licenseNumber: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Check if user came back from Google OAuth
    React.useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                // User is authenticated. Let's check if they already have a restaurant profile.
                const { data: profile } = await supabase
                    .from('restaurants')
                    .select('id')
                    .eq('id', session.user.id)
                    .maybeSingle();

                if (!profile) {
                    // No profile found = they need to complete Step 2
                    setAuthUserId(session.user.id);
                    setFormData(prev => ({
                        ...prev,
                        email: session.user.email,
                        ownerName: session.user.user_metadata?.full_name || ''
                    }));
                    setStep(2);
                } else {
                    // Profile exists, they are just logging in. Redirect to dashboard.
                    navigate('/partner-dashboard');
                }
            }
        };
        checkSession();

        // Listen for auth changes (like returning from Google redirect)
        const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN' && session?.user) {
                checkSession();
            }
        });

        return () => authListener.subscription.unsubscribe();
    }, [navigate]);

    const handleEmailSignUp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    emailRedirectTo: `${window.location.origin}/register-partner`,
                    data: {
                        role: 'restaurant'
                    }
                }
            });

            if (authError) throw authError;

            if (authData?.user) {
                if (authData?.session) {
                    // Email confirm is OFF (or they used OAuth). They are logged in.
                    setAuthUserId(authData.user.id);
                    setStep(2); // Move to business details form
                    setMessage({ type: 'success', text: 'Account created! Please provide business details.' });
                } else {
                    // Email confirm is ON. They MUST verify their email before they can insert into `restaurants`.
                    navigate('/verify-email');
                }
            }
        } catch (error) {
            console.error('Error during email sign up:', error.message);
            setMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/register-partner`, // Redirect back to this specific page to complete step 2!
                    queryParams: {
                        prompt: 'select_account',
                    }
                }
            });
            if (error) throw error;
        } catch (error) {
            console.error('Error logging in with Google:', error.message);
            setMessage({ type: 'error', text: 'Google sign in failed.' });
        }
    };

    const handleBusinessDetailsSubmit = async (e) => {
        e.preventDefault();
        if (!authUserId) return;

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const { error: dbError } = await supabase
                .from('restaurants')
                .insert({
                    id: authUserId,
                    name: formData.restaurantName,
                    address: formData.address,
                    owner_name: formData.ownerName,
                    contact_number: formData.contactNumber,
                    type: formData.restaurantType,
                    license_number: formData.licenseNumber
                });

            if (dbError) throw dbError;

            // Update user metadata role just in case (important for Google OAuth users)
            await supabase.auth.updateUser({
                data: { role: 'restaurant', full_name: formData.ownerName }
            });

            setMessage({ type: 'success', text: 'Business profile created! Redirecting to dashboard...' });
            setTimeout(() => {
                navigate('/partner-dashboard');
            }, 2000);

        } catch (error) {
            console.error('Error saving business details:', error.message);
            setMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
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
                    <span className="text-sm font-medium text-brand-yellow ml-2 px-2 py-0.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 hidden sm:inline-block">For Partners</span>
                </Link>
                <div className="text-sm text-gray-400 hidden md:block">
                    Need help? <a href="#" className="text-brand-yellow hover:underline">Contact Support</a>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center p-4 md:p-8">
                <div className="w-full max-w-4xl bg-[#1A1A1A] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-8 duration-500">

                    {/* Left Panel - Branding & Benefits */}
                    <div className="hidden md:flex md:w-5/12 bg-gradient-to-br from-[#222] to-brand-dark p-10 flex-col justify-between relative overflow-hidden border-r border-white/5">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-outfit font-bold mb-6 text-brand-yellow leading-tight">Grow your business with ETable</h2>
                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0 mt-1">✓</div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">Eliminate No-shows</h4>
                                        <p className="text-sm text-gray-400">Track real-time GPS arrivals of your booked customers.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0 mt-1">✓</div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">Optimize Floor Space</h4>
                                        <p className="text-sm text-gray-400">Dynamically allocate tables right as diners walk through the door.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0 mt-1">✓</div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">Predictive Queueing</h4>
                                        <p className="text-sm text-gray-400">Use AI to forecast peak hours and manage walk-ins efficiently.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="relative z-10 mt-12 bg-white/5 p-4 rounded-xl border border-white/10">
                            <p className="text-sm text-gray-300 italic mb-3">"ETable increased our table turnover by 20% in the first month by eliminating dead time between reservations."</p>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gray-600"></div>
                                <div>
                                    <div className="text-sm font-bold text-white">Sarah Jenkins</div>
                                    <div className="text-xs text-brand-yellow">Owner, The Rustic Spoon</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Registration Form */}
                    <div className="w-full md:w-7/12 p-8 sm:p-10 text-white bg-[#1A1A1A]">

                        <div className="mb-8">
                            <h1 className="text-3xl font-outfit font-bold mb-2 text-white">
                                {step === 1 ? 'Register your restaurant' : 'Complete your profile'}
                            </h1>
                            <p className="text-gray-400 text-sm">
                                {step === 1 ? 'Create an account to get started.' : 'Please provide your business details to finish setup.'}
                            </p>
                        </div>

                        {step === 1 && (
                            <>
                                <form onSubmit={handleEmailSignUp} className="flex flex-col gap-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {/* Email Login */}
                                        <div className="relative group col-span-1 md:col-span-2">
                                            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Account Email</label>
                                            <input
                                                type="email" required placeholder="Business Email for login"
                                                className="w-full px-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>

                                        {/* Password Input */}
                                        <div className="relative group col-span-1 md:col-span-2">
                                            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Secure Password</label>
                                            <input
                                                type="password" required placeholder="Min 8 characters"
                                                className="w-full px-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {message.text && (
                                        <div className={`p-4 rounded-xl text-sm font-medium ${message.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                                            {message.text}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-brand-yellow text-brand-dark py-4 rounded-xl text-md font-bold mt-4 shadow-lg shadow-brand-yellow/20 hover:bg-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {loading ? 'Creating Account...' : 'Continue to Business Details'}
                                    </button>
                                </form>

                                {/* Divider */}
                                <div className="flex items-center gap-4 my-8">
                                    <div className="h-px bg-white/10 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Or</span>
                                    <div className="h-px bg-white/10 flex-1"></div>
                                </div>

                                {/* Google Sign In Button */}
                                <button
                                    onClick={handleGoogleSignIn}
                                    className="w-full flex items-center justify-center gap-3 bg-[#222] border border-white/10 py-3.5 rounded-xl text-white font-semibold hover:bg-[#2a2a2a] hover:border-white/20 transition-all active:scale-[0.98]"
                                >
                                    <svg viewBox="0 0 24 24" className="w-6 h-6">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                        <path d="M1 1h22v22H1z" fill="none" />
                                    </svg>
                                    Continue with Google
                                </button>

                                <p className="text-center mt-6 text-gray-400 text-sm">
                                    Already have a partner account? <Link to="/partner-login" className="text-brand-yellow font-semibold hover:underline">Sign in</Link>
                                </p>
                            </>
                        )}

                        {step === 2 && (
                            <form onSubmit={handleBusinessDetailsSubmit} className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-8 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {/* Restaurant Name */}
                                    <div className="relative group col-span-1 md:col-span-2">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Restaurant Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <StoreIcon size={18} />
                                            </div>
                                            <input
                                                type="text" required placeholder="e.g. The Golden Fork"
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.restaurantName} onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Complete Address */}
                                    <div className="relative group col-span-1 md:col-span-2">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Complete Address</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 pt-3 pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <MapPin size={18} />
                                            </div>
                                            <textarea
                                                required rows="2" placeholder="Street layout, building number, locality"
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm resize-none"
                                                value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            ></textarea>
                                        </div>
                                    </div>

                                    {/* Owner/Manager Name */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Owner Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <User size={18} />
                                            </div>
                                            <input
                                                type="text" required placeholder="Full Name"
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.ownerName} onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Contact Number */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Contact Number</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <Phone size={18} />
                                            </div>
                                            <input
                                                type="tel" required placeholder="+1 (555) 000-0000"
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.contactNumber} onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Restaurant Type */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Restaurant Type</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <Briefcase size={18} />
                                            </div>
                                            <select
                                                required
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all text-sm text-white appearance-none cursor-pointer"
                                                value={formData.restaurantType} onChange={(e) => setFormData({ ...formData, restaurantType: e.target.value })}
                                            >
                                                <option value="" disabled className="text-gray-500">Select Category</option>
                                                <option value="casual">Casual Dining</option>
                                                <option value="fine_dining">Fine Dining</option>
                                                <option value="cafe">Cafe / Bistro</option>
                                                <option value="bar_pub">Bar / Pub</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* License Number */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">License Number</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-brand-yellow transition-colors">
                                                <FileText size={18} />
                                            </div>
                                            <input
                                                type="text" required placeholder="FSSAI / Business Reg. No"
                                                className="w-full pl-11 pr-4 py-3 bg-[#222] border border-white/10 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all placeholder:text-gray-600 text-sm"
                                                value={formData.licenseNumber}
                                                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {message.text && (
                                    <div className={`p-4 rounded-xl text-sm font-medium ${message.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                                        {message.text}
                                    </div>
                                )}

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-brand-yellow text-brand-dark py-4 rounded-xl text-md font-bold mt-4 shadow-lg shadow-brand-yellow/20 hover:bg-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Saving Profile...' : 'Complete Registration'}
                                </button>

                                <button type="button" onClick={() => setStep(1)} className="mt-2 text-sm text-gray-400 hover:text-white transition-colors">
                                    ← Back
                                </button>
                            </form>
                        )}

                    </div>
                </div>
            </main>

        </div>
    );
}
