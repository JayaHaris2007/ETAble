import React, { useState, useEffect } from 'react';
import { Utensils } from 'lucide-react';

export default function Navbar({ onGetStarted }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-2 font-outfit text-2xl font-extrabold tracking-tight cursor-pointer">
                    <Utensils className="text-brand-orange" size={28} />
                    E<span className="text-brand-orange">Table</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 font-medium">
                    <a href="#how" className="hover:text-brand-orange transition-colors">How it Works</a>
                    <a href="#features" className="hover:text-brand-orange transition-colors">Features</a>
                    <a href="#pricing" className="hover:text-brand-orange transition-colors">For Restaurants</a>
                    <button
                        onClick={onGetStarted}
                        className="btn-primary py-2.5 px-6 text-base"
                    >
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
}
