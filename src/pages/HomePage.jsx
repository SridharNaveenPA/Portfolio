/**
 * HomePage — full-screen hero with name, title, CTA, and social links.
 * Clean, centered, editorial layout on a white background.
 */

import { useNavigate } from 'react-router-dom';
import { ArrowRight, Instagram, Mail, WhatsApp } from '../components/ui/Icons';
import '../styles/homepage.css';

// Profile image — replace with your actual photo path once provided.
// Place your image at: src/assets/images/profile.jpg
// Then change this import to: import profileImg from '../assets/images/profile.jpg';
const profileImg = null;

export default function HomePage() {
  const navigate = useNavigate();

  const handleWatchEdits = () => {
    navigate('/reels');
  };

  return (
    <main className="homepage">
      <section className="hero" aria-label="Introduction">

        {/* Profile image or initials placeholder */}
        <div className="hero__avatar-wrapper" aria-hidden="true">
          {profileImg ? (
            <img
              src={profileImg}
              alt="Sridhar Naveen"
              className="hero__avatar"
              width={112}
              height={112}
            />
          ) : (
            <div className="hero__avatar-placeholder" aria-label="SN initials">
              SN
            </div>
          )}
        </div>

        {/* Name and title */}
        <div className="hero__text">
          <h1 className="hero__name">
            Sridhar <span>Naveen</span>
          </h1>
          <p className="hero__title">Freelance Video Editor</p>
        </div>

        <div className="hero__divider" aria-hidden="true" />

        {/* Primary CTA */}
        <button
          className="hero__cta"
          onClick={handleWatchEdits}
          aria-label="Watch my edits — open video portfolio"
        >
          Watch My Edits
          <ArrowRight className="hero__cta-icon" aria-hidden="true" />
        </button>

        {/* Social links */}
        <nav className="hero__social" aria-label="Social and contact links">
          <a
            href="https://www.instagram.com/sridharnaveenn/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram — @sridharnaveenn"
          >
            <Instagram aria-hidden="true" />
          </a>

          <a
            href="mailto:capturedbysrid@gmail.com"
            className="social-link"
            aria-label="Email Sridhar Naveen"
          >
            <Mail aria-hidden="true" />
          </a>

          <a
            href="https://wa.me/918807274262"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="WhatsApp Sridhar Naveen"
          >
            <WhatsApp aria-hidden="true" />
          </a>
        </nav>
      </section>

      {/* Subtle scroll hint */}
      <div className="homepage__scroll-hint" aria-hidden="true">
        <span>scroll</span>
      </div>
    </main>
  );
}
