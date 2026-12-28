import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import {
  FiMail,
  FiSend,
  FiMapPin,
  FiPhone,
  FiUser,
  FiMessageSquare,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';
import './Contact.css';

/* ── EmailJS config ─────────────────────────────── */
const EMAILJS_PUBLIC_KEY = 'wrzGPvG8Dq_aUT-zh';
const EMAILJS_SERVICE_ID = 'service_o243fyw';
const EMAILJS_TEMPLATE_ID = 'template_06srgch';

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const EMAIL_ADDRESS = 'riturajkumar.dev@gmail.com';

/* ── Social links ───────────────────────────────── */
const socials = [
  { icon: FaGithub, href: 'https://github.com/Ritu-Raj-K', label: 'GitHub', color: '#f8fafc' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/ritu-raj-k/', label: 'LinkedIn', color: '#38bdf8' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Ritu-Raj-K/', label: 'LeetCode', color: '#fbbf24' },
  { icon: FaXTwitter, href: 'https://x.com/Raj_Ritu_Kumar', label: 'X (Twitter)', color: '#e2e8f0' },
  { icon: FaInstagram, href: 'https://www.instagram.com/raj.ritu.kumar', label: 'Instagram', color: '#f472b6' },
];

/* ── Contact Component ──────────────────────────── */
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', sms: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 70);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback silently */
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const mobile = formData.mobile.trim();
    const sms = formData.sms.trim();

    if (!name || !email || !mobile || !sms) {
      setErrorMsg('Please complete all required fields.');
      setStatus('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name, email, mobile, sms })
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', mobile: '', sms: '' });
        setTimeout(() => setStatus('idle'), 5000);
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        setErrorMsg('Unable to send message right now. Please try again or email directly.');
        setStatus('error');
      });
  };

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      <div className="contact__bg-orb" />
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag scroll-reveal">Get In Touch</div>
          <h2 className="section-title scroll-reveal">
            Let&apos;s <span>Connect</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Open to full-time roles, internships, and collaborative software projects. Reach out directly or send a message.
          </p>
        </div>

        <div className="contact__grid">
          {/* ── Left Info Card ── */}
          <aside className="contact__info-card scroll-reveal">
            <div className="contact__info-top">
              <div className="contact__card-head">
                <h3 className="contact__card-title">Direct Contact</h3>
                <span className="contact__response-tag">
                  <FiClock size={11} /> ~24h Reply
                </span>
              </div>

              <p className="contact__info-desc">
                For hiring inquiries, freelance work, or technical discussions, feel free to contact me using any channel below.
              </p>

              <div className="contact__info-items">
                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <FiMail size={15} />
                  </div>
                  <div className="contact__info-body">
                    <div className="contact__info-label">Email</div>
                    <div className="contact__email-row">
                      <a href={`mailto:${EMAIL_ADDRESS}`} className="contact__info-link">
                        {EMAIL_ADDRESS}
                      </a>
                      <button
                        type="button"
                        className="contact__copy-btn"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        title={copied ? 'Copied!' : 'Copy email'}
                      >
                        {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <FiPhone size={15} />
                  </div>
                  <div className="contact__info-body">
                    <div className="contact__info-label">Phone / WhatsApp</div>
                    <a href="tel:+919507091174" className="contact__info-link">
                      +91 9507091174
                    </a>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <FiMapPin size={15} />
                  </div>
                  <div className="contact__info-body">
                    <div className="contact__info-label">Location</div>
                    <div className="contact__info-value">Ghaziabad, Uttar Pradesh, India</div>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon contact__info-icon--green">
                    <FiCheckCircle size={15} />
                  </div>
                  <div className="contact__info-body">
                    <div className="contact__info-label">Availability</div>
                    <div className="contact__info-value contact__info-available">
                      Open to Opportunities
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned Socials Footer */}
            <div className="contact__socials">
              <span className="contact__socials-title">Connect</span>
              <div className="contact__socials-row">
                {socials.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social"
                    aria-label={label}
                    title={label}
                    style={{ '--social-color': color }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* ── Right Form Card ── */}
          <form
            className="contact__form scroll-reveal"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact__card-head">
              <h3 className="contact__card-title">Send a Message</h3>
              <span className="contact__form-hint">All fields required</span>
            </div>

            {/* Name + Email row */}
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">Full Name</label>
                <div className="contact__input-wrap">
                  <FiUser size={14} className="contact__input-icon" />
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    className="contact__input"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">Email Address</label>
                <div className="contact__input-wrap">
                  <FiMail size={14} className="contact__input-icon" />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    className="contact__input"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Mobile */}
            <div className="contact__field">
              <label htmlFor="contact-mobile" className="contact__label">Phone / WhatsApp</label>
              <div className="contact__input-wrap">
                <FiPhone size={14} className="contact__input-icon" />
                <input
                  id="contact-mobile"
                  name="mobile"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="contact__input"
                  value={formData.mobile}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="contact__field contact__field--grow">
              <label htmlFor="contact-sms" className="contact__label">Message</label>
              <div className="contact__textarea-wrap">
                <FiMessageSquare size={14} className="contact__textarea-icon" />
                <textarea
                  id="contact-sms"
                  name="sms"
                  rows={5}
                  placeholder="Share details about your role, project, or inquiry..."
                  className="contact__textarea"
                  value={formData.sms}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
              </div>
            </div>

            {/* Status messages */}
            {status === 'error' && errorMsg && (
              <div className="contact__status contact__status--error" role="alert">
                <FiAlertCircle size={15} /> {errorMsg}
              </div>
            )}
            {status === 'success' && (
              <div className="contact__status contact__status--success" role="status">
                <FiCheckCircle size={15} /> Message sent successfully. I will respond within 24 hours.
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`btn-primary contact__submit ${status === 'sending' ? 'contact__submit--loading' : ''}`}
              disabled={status === 'sending' || status === 'success'}
            >
              {status === 'sending' ? (
                <>
                  <span className="contact__spinner" /> Sending Message…
                </>
              ) : status === 'success' ? (
                <>
                  <FiCheckCircle size={15} /> Message Sent
                </>
              ) : (
                <>
                  <FiSend size={14} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
