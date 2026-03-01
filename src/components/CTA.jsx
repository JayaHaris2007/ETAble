import React from 'react';

export default function CTA({ onGetStarted }) {
    return (
        <section className="py-24 bg-brand-cream text-center">
            <div className="max-w-3xl mx-auto px-6 fade-up">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to modernize your dining?</h2>
                <p className="text-lg text-brand-text mb-10 max-w-xl mx-auto leading-relaxed">
                    Join thousands of smart diners and forward-thinking restaurants revolutionizing table management.
                </p>
                <button onClick={onGetStarted} className="btn-primary py-4 px-10 text-xl font-bold">
                    Get ETable Today
                </button>
            </div>
        </section>
    );
}
