'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Script from 'next/script';

export default function Home() {
  const beeModelRef = useRef<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = Array.from(document.querySelectorAll('section'));
      const shiftPositions = [0, -20, 0, 25];
      const cameraOrbits = [[90, 90], [-45, 90], [-180, 0], [45, 90]];
      
      const sectionOffsets = sections.map(section => section.getBoundingClientRect().top + window.scrollY);
      const lastSectionIndex = sections.length - 1;

      const interpolate = (start: number, end: number, progress: number) => start + (end - start) * progress;

      const getScrollProgress = (scrolly: number) => {
        for (let i = 0; i < lastSectionIndex; i++) {
          if (scrolly >= sectionOffsets[i] && scrolly < sectionOffsets[i + 1]) {
            return i + (scrolly - sectionOffsets[i]) / (sectionOffsets[i + 1] - sectionOffsets[i]);
          }
        }
        return lastSectionIndex;
      };

      const scrollProgress = getScrollProgress(window.scrollY);
      const sectionIndex = Math.floor(scrollProgress);
      const sectionProgress = scrollProgress - sectionIndex;

      const currentShift = interpolate(
        shiftPositions[sectionIndex],
        shiftPositions[sectionIndex + 1] ?? shiftPositions[sectionIndex],
        sectionProgress
      );

      const currentOrbit = cameraOrbits[sectionIndex].map((val, i) =>
        interpolate(val, cameraOrbits[sectionIndex + 1]?.[i] ?? val, sectionProgress)
      );

      if (beeModelRef.current) {
        beeModelRef.current.style.transform = `translateX(${currentShift}%)`;
        beeModelRef.current.setAttribute('camera-orbit', `${currentOrbit[0]}deg ${currentOrbit[1]}deg`);
      }
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach(el => revealObserver.unobserve(el));
    };
  }, []);

  return (
    <>
      <Script src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js" type="module" />
      
      <header className="header">
        <a href="#" className="logo">
          <span className="logo-icon">
            <i className="fa-solid fa-code"></i>
          </span>
          <span className="logo-text">IronCoding</span>
        </a>
        <nav className="nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#gallery" className="nav-link">Gallery</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        <button className="cta-button">
          <span>Get Started</span>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </header>

      <model-viewer
        ref={beeModelRef}
        src="/bee_flying.glb"
        id="bee-model"
        camera-orbit="90deg 90deg"
        auto-rotate-delay="0"
        interaction-prompt="none"
        touch-action="none"
        autoplay
      />

      <section className="home" id="home">
        <div className="hero-content">
          <span className="hero-label reveal">Immersive 3D Experience</span>
          <h1 className="hero-title reveal animation-delay-100">
            <span className="title-line">Nature&apos;s Most</span>
            <span className="title-line gold-text">Remarkable</span>
            <span className="title-line">Creation</span>
          </h1>
          <p className="hero-description reveal animation-delay-200">
            Discover the intricate beauty of pollinators through an award-winning
            interactive 3D journey that celebrates the wonders of the natural world.
          </p>
          <div className="hero-buttons reveal animation-delay-300">
            <button className="btn-primary">
              <span>Explore Now</span>
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-content">
          <div className="about-header">
            <span className="section-label reveal">Discovery</span>
            <h2 className="section-title reveal animation-delay-100">
              The Art of <span className="gold-text">Pollination</span>
            </h2>
          </div>
          <div className="about-grid">
            <div className="about-text reveal animation-delay-200">
              <p className="lead-text">
                Bees are nature&apos;s master architects and essential guardians of our ecosystem,
                responsible for pollinating over 80% of flowering plants worldwide.
              </p>
              <p className="body-text">
                Their intricate dance language, remarkable navigation abilities, and tireless
                work ethic make them one of the most fascinating creatures on Earth. Each
                colony operates as a superorganism, with thousands of individuals working
                in perfect harmony.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">80%</span>
                  <span className="stat-label">Plants Pollinated</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">20K+</span>
                  <span className="stat-label">Species Worldwide</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">5M</span>
                  <span className="stat-label">Flowers Per Colony</span>
                </div>
              </div>
              <a href="#" className="link-button">
                <span>Discover More</span>
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="gallery-header">
          <span className="section-label reveal">Collection</span>
          <h2 className="section-title reveal animation-delay-100">
            Visual <span className="gold-text">Gallery</span>
          </h2>
          <p className="section-description reveal animation-delay-200">
            Explore our curated collection of stunning macro photography
          </p>
        </div>
        <div className="gallery-content">
          <div className="gallery-card reveal animation-delay-200">
            <div className="card-inner">
              <div className="card-image">
                <Image src="/bee1.png" alt="Honeybee on flower" width={400} height={400} />
              </div>
              <div className="card-overlay">
                <span className="card-title">Golden Harvest</span>
                <span className="card-subtitle">Macro Photography</span>
              </div>
            </div>
            <div className="card-accent"></div>
          </div>
          <div className="gallery-card reveal animation-delay-300">
            <div className="card-inner">
              <div className="card-overlay">
                <span className="card-title">Morning Dew</span>
                <span className="card-subtitle">Nature Series</span>
              </div>
            </div>
            <div className="card-accent"></div>
          </div>
          <div className="gallery-card reveal animation-delay-400">
            <div className="card-inner">
              <div className="card-image">
                <Image src="/bee3.png" alt="Bee collecting pollen" width={400} height={400} />
              </div>
              <div className="card-overlay">
                <span className="card-title">Pollen Dance</span>
                <span className="card-subtitle">Wildlife Portrait</span>
              </div>
            </div>
            <div className="card-accent"></div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-container">
          <form className="contact-form reveal animation-delay-200">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Tell us about your project..." rows={4} required></textarea>
            </div>
            <button type="submit" className="btn-primary full-width">
              <span>Send Message</span>
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#" className="logo">
              <span className="logo-icon">
                <i className="fa-solid fa-code"></i>
              </span>
              <span className="logo-text">IronCoding</span>
            </a>
            <p className="footer-tagline">Crafting immersive digital experiences</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="Twitter">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="https://www.instagram.com/iron.snippet?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="social-link" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 IronCoding. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
