import React from 'react';
import { MapPin, Clock, Users, TrendingUp } from 'lucide-react';

export default function Features() {
    return (
        <section id="features" className="py-24 bg-brand-cream">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 fade-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">The Power of Live Location</h2>
                    <p className="text-lg text-brand-text max-w-2xl mx-auto">
                        We replace static time slots with real-world movement tracking, eliminating no-shows and minimizing empty restaurant floors automatically based on GPS.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-brand-orange/20 transition-all duration-300 fade-up stagger-1">
                        <div className="w-14 h-14 rounded-2xl bg-brand-cream text-brand-orange flex items-center justify-center mb-6">
                            <MapPin size={28} />
                        </div>
                        <h3 className="text-2xl font-semibold mb-3">Live ETA Sync</h3>
                        <p className="text-brand-text leading-relaxed">We stream your real-time travel progress securely. Stuck in traffic? We push your slot down automatically.</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-brand-orange/20 transition-all duration-300 fade-up stagger-2">
                        <div className="w-14 h-14 rounded-2xl bg-brand-cream text-brand-orange flex items-center justify-center mb-6">
                            <Clock size={28} />
                        </div>
                        <h3 className="text-2xl font-semibold mb-3">Geofenced Alerts</h3>
                        <p className="text-brand-text leading-relaxed">As you cross a 5-minute geofence radius, the kitchen and host stand trigger table prep sequences instantly.</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-brand-orange/20 transition-all duration-300 fade-up stagger-3">
                        <div className="w-14 h-14 rounded-2xl bg-brand-cream text-brand-orange flex items-center justify-center mb-6">
                            <Users size={28} />
                        </div>
                        <h3 className="text-2xl font-semibold mb-3">Dynamic Queuing</h3>
                        <p className="text-brand-text leading-relaxed">No rigid cut-offs. Groups are continually matched to tables based purely on who is physically arriving next.</p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-brand-orange/20 transition-all duration-300 fade-up stagger-4">
                        <div className="w-14 h-14 rounded-2xl bg-brand-cream text-brand-orange flex items-center justify-center mb-6">
                            <TrendingUp size={28} />
                        </div>
                        <h3 className="text-2xl font-semibold mb-3">AI Forecasting</h3>
                        <p className="text-brand-text leading-relaxed">Combines traffic data, weather, and historical walk-in velocity to predict peak crowds and wait times.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
