import React, { useState } from 'react';
import {
  Send,
  CheckCircle,
  XCircle,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  AlertCircle,
} from 'lucide-react';

const Message: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [touched, setTouched] = useState({
    fullName: false,
    contact: false,
    message: false,
  });

  // Validation functions
  const validateName = (name: string) => {
    if (!name.trim()) return 'Full name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    if (name.trim().length > 50) return 'Name must be less than 50 characters';
    if (!/^[a-zA-Z\s'-]+$/.test(name.trim()))
      return 'Name can only contain letters, spaces, hyphens, and apostrophes';
    return '';
  };

  const validateContact = (contact: string) => {
    if (!contact.trim()) return 'Email or phone number is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[(]?[\d\s\-\(\)]{10,}$/;

    const isEmail = emailRegex.test(contact.trim());
    const isPhone = phoneRegex.test(contact.trim().replace(/[\s\-\(\)]/g, ''));

    if (!isEmail && !isPhone) {
      return 'Please enter a valid email address or phone number';
    }
    return '';
  };

  const validateMessage = (msg: string) => {
    if (!msg.trim()) return 'Message is required';
    if (msg.trim().length < 10) return 'Message must be at least 10 characters';
    if (msg.trim().length > 1000) return 'Message must be less than 1000 characters';
    return '';
  };

  // Get validation errors
  const nameError = touched.fullName ? validateName(fullName) : '';
  const contactError = touched.contact ? validateContact(contact) : '';
  const messageError = touched.message ? validateMessage(message) : '';

  const hasErrors = !!(nameError || contactError || messageError);
  const canSend = fullName.trim() && contact.trim() && message.trim() && !hasErrors;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();

    setTouched({ fullName: true, contact: true, message: true });
    if (!canSend || isSending) return;

    setIsSending(true);
    setStatus('idle');

    try {
      await new Promise((res) => setTimeout(res, 1200)); // fake API
      setIsSending(false);
      setStatus('success');
      setFullName('');
      setContact('');
      setMessage('');
      setTouched({ fullName: false, contact: false, message: false });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setIsSending(false);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const handleClear = () => {
    setFullName('');
    setContact('');
    setMessage('');
    setStatus('idle');
    setTouched({ fullName: false, contact: false, message: false });
  };

  return (
    <section className="max-w-3xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl p-8 mt-10 shadow-2xl">
      <h3 className="text-xl font-bold text-white mb-2">Send us a message</h3>
      <p className="text-sm text-slate-400 mb-6">
        Have an idea, feedback, or want to connect? Leave your full name, email or phone, and your message below.
      </p>

      <form onSubmit={handleSend} className="space-y-6">
        {/* Full Name & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="block">
            <span className="text-sm text-slate-300">Full name <span className="text-red-400">*</span></span>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => handleBlur('fullName')}
              className={`mt-2 block w-full px-3 py-2 bg-slate-800 rounded-lg border text-white focus:outline-none transition-colors
                ${nameError ? 'border-red-500 focus:border-red-500' : touched.fullName && !nameError ? 'border-green-500 focus:border-green-500' : 'border-slate-700 focus:border-purple-500'}
              `}
              placeholder="Jane Doe"
              required
              maxLength={50}
            />
            {nameError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3 w-3" /> {nameError}
              </p>
            )}
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">Email or Phone <span className="text-red-400">*</span></span>
            <input
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              onBlur={() => handleBlur('contact')}
              className={`mt-2 block w-full px-3 py-2 bg-slate-800 rounded-lg border text-white focus:outline-none transition-colors
                ${contactError ? 'border-red-500 focus:border-red-500' : touched.contact && !contactError ? 'border-green-500 focus:border-green-500' : 'border-slate-700 focus:border-purple-500'}
              `}
              placeholder="you@example.com or +1 555 5555"
              required
            />
            {contactError && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3 w-3" /> {contactError}
              </p>
            )}
          </label>
        </div>

        {/* Message */}
        <label className="block">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">
              Message <span className="text-red-400">*</span>
            </span>
            <span
              className={`text-xs ${
                message.length > 900
                  ? 'text-red-400'
                  : message.length > 800
                  ? 'text-yellow-400'
                  : 'text-slate-400'
              }`}
            >
              {message.length}/1000
            </span>
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onBlur={() => handleBlur('message')}
            className={`mt-2 block w-full px-3 py-2 bg-slate-800 rounded-lg border text-white focus:outline-none transition-colors h-32 resize-none
              ${messageError ? 'border-red-500 focus:border-red-500' : touched.message && !messageError ? 'border-green-500 focus:border-green-500' : 'border-slate-700 focus:border-purple-500'}
            `}
            placeholder="Write your message... (minimum 10 characters)"
            required
            maxLength={1000}
          />
          {messageError && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" /> {messageError}
            </p>
          )}
        </label>

        {/* Buttons + Socials */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              type="submit"
              disabled={!canSend || isSending}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-orange-500 disabled:from-slate-700 disabled:to-slate-700 text-white px-5 py-2.5 rounded-lg font-medium hover:scale-105 disabled:hover:scale-100 transition-transform disabled:cursor-not-allowed"
            >
              {isSending ? (
                <>
                  <svg
                    className="w-4 h-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="4"
                    />
                    <path
                      d="M22 12a10 10 0 00-10-10"
                      stroke="white"
                      strokeWidth="4"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Clear
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Twitter className="h-4 w-4 text-slate-300" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Instagram className="h-4 w-4 text-slate-300" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Linkedin className="h-4 w-4 text-slate-300" />
            </a>
            <a
              href="mailto:contact@example.com"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Mail className="h-4 w-4 text-slate-300" />
            </a>
          </div>
        </div>

        {/* Validation Summary */}
        {(touched.fullName || touched.contact || touched.message) && hasErrors && (
          <div className="mt-3 p-3 bg-red-900/20 border border-red-800 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-red-400">
              <XCircle className="h-4 w-4" />
              <span>Please fix the errors above before submitting</span>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div className="mt-3 p-3 bg-green-900/20 border border-green-800 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-green-400">
              <CheckCircle className="h-5 w-5" />
              <span>Message sent successfully. We'll get back to you soon.</span>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="mt-3 p-3 bg-red-900/20 border border-red-800 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-rose-400">
              <XCircle className="h-5 w-5" />
              <span>Failed to send message. Please try again later.</span>
            </div>
          </div>
        )}
      </form>
    </section>
  );
};

export default Message;
