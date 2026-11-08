'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AboutOpening from '@/components/AboutOpening';
import CaseStudies from '@/components/CaseStudies';
import CaseStudyModal from '@/components/CaseStudyModal';
import ClientMarquee from '@/components/ClientMarquee';
import NumbersDontLie from '@/components/NumbersDontLie';
import Process from '@/components/Process';
import Comparison from '@/components/Comparison';
import Services from '@/components/Services';
import ServiceModal from '@/components/ServiceModal';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');

    // Reveal elements currently inside viewport immediately
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('visible');
      }
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      reveals.forEach((el) => {
        if (!el.classList.contains('visible')) {
          observer.observe(el);
        }
      });

      return () => observer.disconnect();
    }
  }, []);

  return (
    <main>
      <Navbar />
      <AboutOpening />
      <CaseStudies onOpenCase={(id) => setSelectedCase(id)} />
      <ClientMarquee />
      <NumbersDontLie />
      <Process />
      <Comparison />
      <Services onSelectService={(num) => setSelectedService(num)} />
      <ContactForm />
      <Footer />

      {/* Interactive Overlays */}
      <CaseStudyModal
        caseId={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
      <ServiceModal
        serviceId={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </main>
  );
}
