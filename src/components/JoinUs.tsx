import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Link as LinkIcon, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function JoinUs() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we'd send this to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="apple-card p-12 text-center max-w-lg w-full"
        >
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-[#8b5cf6]" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Application Received</h2>
          <p className="text-[#86868b] mb-8">
            Thank you for your interest in joining Lumina Society. Our team will review your profile and get back to you shortly.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="apple-button w-full"
          >
            Send Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold tracking-tight mb-6"
        >
          Join the <span className="text-[#8b5cf6]">Society.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-[#86868b] max-w-2xl mx-auto"
        >
          We're looking for visionary designers, architects, and AI enthusiasts to help us redefine the future of interior design.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="apple-card p-8 md:p-12"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-[#8b5cf6]" />
                Full Name
              </label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] outline-none transition-all"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8b5cf6]" />
                Email Address
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] outline-none transition-all"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8b5cf6]" />
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] outline-none transition-all"
              />
            </div>

            {/* Portfolio */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-[#8b5cf6]" />
                Portfolio / LinkedIn
              </label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] outline-none transition-all"
              />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8b5cf6]" />
              Why do you want to work with us?
            </label>
            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your passion for design and technology..."
              className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] outline-none transition-all resize-none"
            />
          </div>

          <button type="submit" className="apple-button w-full flex items-center justify-center gap-2 text-lg py-4">
            <Send className="w-5 h-5" />
            Submit Application
          </button>
        </form>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6">
          <h4 className="font-semibold mb-2">Creative Freedom</h4>
          <p className="text-sm text-[#86868b]">We value unique perspectives and experimental design approaches.</p>
        </div>
        <div className="p-6">
          <h4 className="font-semibold mb-2">Cutting-edge Tech</h4>
          <p className="text-sm text-[#86868b]">Work with the latest AI models and spatial computing tools.</p>
        </div>
        <div className="p-6">
          <h4 className="font-semibold mb-2">Global Impact</h4>
          <p className="text-sm text-[#86868b]">Your designs will reach and inspire users from all over the world.</p>
        </div>
      </div>
    </div>
  );
}
