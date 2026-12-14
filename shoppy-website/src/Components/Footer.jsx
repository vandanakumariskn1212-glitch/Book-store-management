
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-about">
          <h2 className="footer-logo">
            <span>B</span> BookNest
          </h2>

          <p>
            Find your next favorite read at BookNest.
            Discover stories, ideas, and books for every reader.
            Read more, discover more.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook">f</a>
            <a href="https://instagram.com" aria-label="Instagram">◎</a>
            <a href="https://twitter.com" aria-label="Twitter">𝕏</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/product">Products</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Customer Support */}
        <div className="footer-links">
          <h3>Customer Support</h3>
          <a href="/help">Help Center</a>
          <a href="/faq">FAQs</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <span>📍</span> India
          </p>

          <p>
            <span>📧</span> support@booknest.com
          </p>

          <p>
            <span>📞</span> +91 9876543210
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BookNest.
          All Rights Reserved.
        </p>

        <p>Designed with care by BookNest</p>
      </div>

    </footer>
  );
};

export default Footer;
