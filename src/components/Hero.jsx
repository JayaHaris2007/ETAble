import React from 'react';
import { MapPin, Smartphone, ArrowRight } from 'lucide-react';

export default function Hero({ onGetStarted }) {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden"
            style={{ background: 'radial-gradient(circle at top right, var(--color-brand-cream) 0%, var(--color-brand-white) 60%)' }}>

            {/* Abstract Floating Elements (Simulating Parallax Right Graphic) */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full z-0 opacity-10 md:opacity-100 pointer-events-none parallax-layer" data-speed="0.2">
                {/* Mock Floating Cards */}
                <div className="absolute bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 float-slow z-10 top-1/4 right-[10%] border border-gray-100">
                    <div className="flex items-center gap-2 bg-status-warning/10 text-status-warning px-4 py-2 rounded-full font-semibold text-sm">
                        <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse"></div>
                        Live ETA: 12 mins
                    </div>
                </div>

                <div className="absolute bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 float-fast z-10 bottom-1/4 right-1/4 border border-gray-100">
                    <MapPin className="text-brand-orange" size={24} />
                    <div className="font-semibold text-brand-dark">GPS Sync Active</div>
                </div>

                <div className="absolute bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 float-medium z-10 top-[45%] left-0 border border-gray-100">
                    <div className="flex items-center gap-2 bg-status-success/10 text-status-success px-4 py-2 rounded-full font-semibold text-sm">
                        <div className="w-2 h-2 rounded-full bg-status-success"></div>
                        Arrival Detected
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                <div className="max-w-2xl fade-up">
                    <h1 className="text-5xl md:text-7xl font-outfit font-bold tracking-tight leading-[1.1] mb-6">
                        Your <span className="text-gradient">location</span> drives your reservation.
                    </h1>
                    <p className="text-xl text-brand-text mb-10 max-w-lg leading-relaxed">
                        The world's first GPS-powered synchronization engine. We broadcast your live ETA to the restaurant, adjusting availability dynamically so your table is ready the second you walk in.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={onGetStarted} className="btn-primary justify-center">
                            Download App <Smartphone size={20} />
                        </button>
                        <button onClick={onGetStarted} className="btn-secondary justify-center">
                            Partner with us <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
