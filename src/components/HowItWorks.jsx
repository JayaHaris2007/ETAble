import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
    return (
        <section id="how" className="py-24 bg-brand-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 fade-up">
                    <h2 className="text-4xl md:text-5xl font-bold">How GPS Routing Works</h2>
                </div>

                <div className="flex flex-col gap-24">

                    {/* Step 1 */}
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 fade-up">
                        <div className="flex-1">
                            <span className="text-brand-orange font-outfit font-bold tracking-widest uppercase text-sm mb-4 block">Step 1</span>
                            <h3 className="text-3xl md:text-4xl font-bold mb-5">Start Your Journey</h3>
                            <p className="text-lg text-brand-text mb-6">
                                Select your destination and broadcast your intent. The app locks onto your GPS coordinates to calculate initial travel metrics.
                            </p>
                            <ul className="flex flex-col gap-4 text-brand-text">
                                <li className="flex items-center gap-3"><ShieldCheck className="text-status-success" size={20} /> Secure Location Tracking</li>
                                <li className="flex items-center gap-3"><ShieldCheck className="text-status-success" size={20} /> Privacy-first Background Sync</li>
                            </ul>
                        </div>
                        <div className="flex-1 w-full flex justify-center relative">
                            <div className="w-full h-[400px] rounded-[2rem] overflow-hidden shadow-2xl relative parallax-layer" data-speed="0.05">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 w-full h-full"></div>
                                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" alt="Restaurant Booking" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20 fade-up">
                        <div className="flex-1">
                            <span className="text-brand-orange font-outfit font-bold tracking-widest uppercase text-sm mb-4 block">Step 2</span>
                            <h3 className="text-3xl md:text-4xl font-bold mb-5">Live ETA Broadcasting</h3>
                            <p className="text-lg text-brand-text">
                                As you travel, changes in traffic or routing continuously update your ETA payload. The restaurant dashboard sees you physically approaching on the map.
                            </p>
                        </div>
                        <div className="flex-1 w-full flex justify-center relative">
                            <div className="w-full h-[400px] rounded-[2rem] overflow-hidden shadow-2xl relative parallax-layer" data-speed="0.05">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 w-full h-full"></div>
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map Route" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 fade-up">
                        <div className="flex-1">
                            <span className="text-brand-orange font-outfit font-bold tracking-widest uppercase text-sm mb-4 block">Step 3</span>
                            <h3 className="text-3xl md:text-4xl font-bold mb-5">Seamless Allocation</h3>
                            <p className="text-lg text-brand-text">
                                When you break the arrival geofence, the matching engine fires perfectly — routing you straight to a table based entirely on your physical arrival velocity.
                            </p>
                        </div>
                        <div className="flex-1 w-full flex justify-center relative">
                            <div className="w-full h-[400px] rounded-[2rem] overflow-hidden shadow-2xl relative parallax-layer" data-speed="0.05">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 w-full h-full"></div>
                                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" alt="Dining Experience" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
