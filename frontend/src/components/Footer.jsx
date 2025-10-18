import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div>
            <h3 className="footer-title-lg">Hype Thread</h3>
            <p className="footer-text">
              Elevating streetwear fashion with premium quality pieces that define contemporary style and comfort.
            </p>
            
            {/* Social Media */}
            <div className="social-icons">
              <a href="#" className="social-icon social-icon-facebook" aria-label="Facebook" tabIndex={0}>
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="social-icon social-icon-instagram" aria-label="Instagram" tabIndex={0}>
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="social-icon social-icon-twitter" aria-label="Twitter" tabIndex={0}>
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="social-icon social-icon-youtube" aria-label="YouTube" tabIndex={0}>
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h4 className="footer-title-md">Quick Links</h4>
            <ul className="link-list">
              <li><a href="#" className="link">About Us</a></li>
              <li><a href="#" className="link">Collections</a></li>
              <li><a href="#" className="link">New Arrivals</a></li>
              <li><a href="#" className="link">Sale</a></li>
              <li><a href="#" className="link">Lookbook</a></li>
              <li><a href="#" className="link">Size Guide</a></li>
            </ul>
          </nav>

          {/* Customer Service */}
          <nav aria-label="Customer Service">
            <h4 className="footer-title-md">Customer Service</h4>
            <ul className="link-list">
              <li><a href="#" className="link">Contact Us</a></li>
              <li><a href="#" className="link">Shipping Info</a></li>
              <li><a href="#" className="link">Returns & Exchanges</a></li>
              <li><a href="#" className="link">Track Your Order</a></li>
              <li><a href="#" className="link">FAQ</a></li>
              <li><a href="#" className="link">Privacy Policy</a></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <address>
            <h4 className="footer-title-md">Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" aria-hidden="true" />
                <span className="text-gray-300">123 Fashion Street<br />New York, NY 10001</span>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" aria-hidden="true" />
                <a href="tel:+15551234567" className="text-gray-300 link">+1 (555) 123-4567</a>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" aria-hidden="true" />
                <a href="mailto:hello@hypethread.com" className="text-gray-300 link">hello@hypethread.com</a>
              </div>
            </div>
          </address>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          <div className="bottom-container">
            <p className="bottom-text">
              © 2024 Hype Thread. All rights reserved.
            </p>
            <nav aria-label="Legal">
              <div className="bottom-links">
                <a href="#" className="link text-xs md:text-sm">Terms of Service</a>
                <a href="#" className="link text-xs md:text-sm">Privacy Policy</a>
                <a href="#" className="link text-xs md:text-sm">Cookie Policy</a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;