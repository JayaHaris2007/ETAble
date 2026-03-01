import React from 'react';
import { Utensils } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 font-outfit text-2xl font-extrabold text-white">
                        <Utensils className="text-brand-orange" size={24} />
                        E<span className="text-brand-orange">Table</span>
                    </div>
                    <div className="text-gray-400 text-sm">
                        © 2026 ETable Systems. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
