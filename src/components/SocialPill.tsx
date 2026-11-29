import React, { useState, useEffect } from 'react';
import { FaInstagram, FaFacebookF, FaTiktok, FaLinkedinIn } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../config/contact';
import './css/SocialPill.css';

const SOCIALS = [
  { href: SOCIAL_LINKS.instagram, className: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.facebook, className: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { href: SOCIAL_LINKS.tiktok, className: 'tiktok', label: 'TikTok', Icon: FaTiktok },
  { href: SOCIAL_LINKS.linkedin, className: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
];

export const SocialPill: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY < 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`social-pill-container ${isVisible ? 'show' : 'hide'}`}>
      {SOCIALS.map(({ href, className, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-icon ${className}`}
          aria-label={label}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
};
