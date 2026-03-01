import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import RoleSelectionModal from '../components/RoleSelectionModal';

export default function LandingPage() {
    const [showRoleModal, setShowRoleModal] = useState(false);

    useEffect(() => {
        // Fade Up Intersection Observer
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        const fadeElements = document.querySelectorAll('.fade-up');
        fadeElements.forEach(el => observer.observe(el));

        // Parallax Effect
        const handleMouseMove = (e) => {
            const parallaxElements = document.querySelectorAll('.parallax-layer');
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;

            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-speed') || 0.1;
                const x = mouseX * 100 * speed;
                const y = mouseY * 100 * speed;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            fadeElements.forEach(el => observer.unobserve(el));
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="min-h-screen bg-brand-white font-inter text-brand-dark selection:bg-brand-orange/20 selection:text-brand-orange overflow-hidden">
            <Navbar onGetStarted={() => setShowRoleModal(true)} />

            <main>
                <Hero onGetStarted={() => setShowRoleModal(true)} />
                <Features />
                <HowItWorks />
                <CTA onGetStarted={() => setShowRoleModal(true)} />
            </main>

            <Footer />

            <RoleSelectionModal
                isOpen={showRoleModal}
                onClose={() => setShowRoleModal(false)}
            />
        </div>
    );
}
