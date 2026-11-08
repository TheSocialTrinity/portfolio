'use client';

import React, { useState, useEffect, useRef } from 'react';

function useCounter(target: number, isStarted: boolean, duration: number = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isStarted) return;
    let startTime: number | null = null;
    let frameId: number;

    const easeOutExpo = (x: number): number => {
      return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
    };

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutExpo(progress);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target, isStarted, duration]);

  return count;
}

export default function NumbersDontLie() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsStarted(true);
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      setIsStarted(true);
    }
  }, []);

  const viewsCount = useCounter(137, isStarted, 1900);
  const revCount = useCounter(945, isStarted, 1900);
  const leadsCount = useCounter(95, isStarted, 1700);
  const followersCount = useCounter(465, isStarted, 1900);

  return (
    <section
      ref={sectionRef}
      className="results section-pad"
      id="results"
      aria-labelledby="results-title"
    >
      <div className="section-kicker reveal">
        <span>04</span>
        <span>Big numbers</span>
      </div>
      <div className="results-heading reveal">
        <h2 id="results-title">
          The numbers<br /><em>don’t lie.</em>
        </h2>
        <p>Proof will live here: screenshots, results, and the numbers that made the work matter.</p>
      </div>
      <div className="numbers-grid">
        <div className="number-card reveal interactive-card">
          <strong>
            {isStarted ? viewsCount : 137}
            <span>M+</span>
          </strong>
          <small>Total views generated</small>
        </div>
        <div className="number-card reveal reveal-delay interactive-card">
          <strong>
            ${isStarted ? revCount : 945}
            <span>K+</span>
          </strong>
          <small>Client revenue created</small>
        </div>
        <div className="number-card reveal reveal-delay-two interactive-card">
          <strong>
            {isStarted ? leadsCount : 95}
            <span>K+</span>
          </strong>
          <small>Qualified inbound leads</small>
        </div>
        <div className="number-card reveal reveal-delay-two interactive-card">
          <strong>
            {isStarted ? followersCount : 465}
            <span>K+</span>
          </strong>
          <small>New audience followers</small>
        </div>
      </div>
    </section>
  );
}
