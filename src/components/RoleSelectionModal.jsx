import React from 'react';
import { X, User, Store, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RoleSelectionModal({ isOpen, onClose }) {
    const navigate = useNavigate();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-brand-dark/50 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-8 md:p-10 max-w-3xl w-full shadow-2xl relative animate-in slide-in-from-bottom-8 zoom-in-95 duration-500">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-brand-dark"
                >
                    <X size={24} />
                </button>

                <div className="text-center mb-10 mt-4">
                    <h2 className="text-3xl md:text-4xl font-outfit font-bold mb-3 text-brand-dark">Choose Your Path</h2>
                    <p className="text-brand-text text-lg">Select how you want to use ETable today.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Diner Option */}
                    <button
                        onClick={() => navigate('/register-diner')}
                        className="group relative text-left border-2 border-gray-100 rounded-2xl p-8 hover:border-brand-orange hover:shadow-lg transition-all duration-300 overflow-hidden bg-white"
                    >
                        {/* Subtle Hover Background */}
                        <div className="absolute inset-0 bg-brand-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="relative z-10 flex flex-col items-center text-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-brand-cream text-brand-orange flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-300">
                                <User size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2 text-brand-dark group-hover:text-brand-orange transition-colors">Diner</h3>
                                <p className="text-brand-text text-sm leading-relaxed mb-6">
                                    Find restaurants, track your live ETA, and walk in exactly when your table is ready.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 text-brand-orange font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Get Started <ArrowRight size={18} />
                            </div>
                        </div>
                    </button>

                    {/* Restaurant Option */}
                    <button
                        onClick={() => navigate('/register-partner')}
                        className="group relative text-left border-2 border-gray-100 rounded-2xl p-8 hover:border-brand-yellow hover:shadow-lg transition-all duration-300 overflow-hidden bg-white"
                    >
                        {/* Subtle Hover Background */}
                        <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="relative z-10 flex flex-col items-center text-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-brand-cream text-brand-yellow flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-300">
                                <Store size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2 text-brand-dark group-hover:text-brand-yellow transition-colors">Restaurant</h3>
                                <p className="text-brand-text text-sm leading-relaxed mb-6">
                                    Manage dynamic queues, monitor live arrivals, and eliminate costly no-shows.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 text-brand-yellow font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                Partner Portal <ArrowRight size={18} />
                            </div>
                        </div>
                    </button>
                </div>

                <div className="mt-10 text-center">
                    <p className="text-sm text-gray-400">
                        Already have an account? <a href="#" className="text-brand-orange hover:underline">Log in</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
