// src/app/contact/page.jsx
'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, Briefcase, User } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    enquiryType: 'general'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const enquiryTypes = [
    { value: 'general', label: 'General Inquiry', icon: MessageSquare },
    { value: 'adjudication', label: 'Adjudication Services', icon: Briefcase },
    { value: 'nomination', label: 'Adjudicator Nomination', icon: User },
    { value: 'legal', label: 'Legal Consultation', icon: CheckCircle }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch(
      'https://testing.hivenarratives.com/api/v1/contact',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          subject: formData.subject,
          message: formData.message,
          enquiry_type: formData.enquiryType,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Faield to submit Try Again');
    }

    setIsSubmitted(true);

    // Reset form after success
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: '',
      enquiryType: 'general',
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);

  } catch (error) {
    console.error('Contact API Error:', error);
    alert(error.message || 'Something Is Wrong');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <>
      {/* Hero Section with Background Image - Mobile Optimized */}
      <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden min-h-[60vh] sm:min-h-[70vh] flex items-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        >
          {/* Dark overlay with low opacity */}
          <div className="absolute inset-0 bg-[#152543]/70"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-10 sm:top-20 left-5 sm:left-20 w-40 h-40 sm:w-64 sm:h-64 bg-[#C9A227]/10 rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-20 w-40 h-40 sm:w-64 sm:h-64 bg-[#152543]/20 rounded-full blur-2xl sm:blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227]" />
              <span className="text-white/90 font-medium text-sm sm:text-base">Get In Touch</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Contact Our
              <span className="block text-[#C9A227]">Expert Team</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-white/80 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
              Have questions about construction adjudication? Need expert advice on a dispute? 
              Reach out to our team for professional guidance and support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {/* Left Column - Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-[#152543] mb-6 sm:mb-8">Contact Information</h2>
              
              {/* Contact Cards */}
              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
                {/* Phone */}
                <div className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl sm:rounded-2xl border border-blue-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#152543] mb-1 sm:mb-2">Phone & Emergency</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-1 sm:mb-2">For immediate assistance or emergency disputes</p>
                    <a href="tel:+15551234567" className="text-base sm:text-xl font-bold text-blue-700 hover:text-blue-800 transition-colors break-words">
                      +1 (555) 123-4567
                    </a>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">24/7 Emergency Line Available</p>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl sm:rounded-2xl border border-green-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#152543] mb-1 sm:mb-2">Email</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-1 sm:mb-2">For general inquiries and documentation</p>
                    <a href="mailto:info@constructionadjudicators.com" className="text-sm sm:text-lg font-medium text-green-700 hover:text-green-800 transition-colors break-all">
                      info@constructionadjudicators.com
                    </a>
                    <div className="mt-1 sm:mt-2 space-y-1">
                      <a href="mailto:nominate@constructionadjudicators.com" className="text-xs sm:text-sm text-green-600 hover:text-green-700 block break-all">
                        nominate@constructionadjudicators.com
                      </a>
                      <a href="mailto:support@constructionadjudicators.com" className="text-xs sm:text-sm text-green-600 hover:text-green-700 block break-all">
                        support@constructionadjudicators.com
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Address */}
                <div className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl sm:rounded-2xl border border-[#C9A227]/30">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#C9A227] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#152543] mb-1 sm:mb-2">Office Address</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-1 sm:mb-2">Our headquarters and main office</p>
                    <div className="text-gray-800 text-sm sm:text-base">
                      <p className="font-medium">Construction Adjudicators Ltd.</p>
                      <p>123 Construction Plaza</p>
                      <p>London EC1V 2NX</p>
                      <p>United Kingdom</p>
                    </div>
                  </div>
                </div>
                
                {/* Hours */}
                <div className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl sm:rounded-2xl border border-gray-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-700 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#152543] mb-1 sm:mb-2">Business Hours</h3>
                    <div className="space-y-1 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monday - Friday</span>
                        <span className="font-medium">9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Saturday</span>
                        <span className="font-medium">10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Sunday</span>
                        <span className="font-medium">Emergency Only</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Emergency Notice */}
              <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-red-200">
                <div className="flex items-center mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-600 flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
                    <Phone className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-red-900">Emergency Dispute?</h4>
                </div>
                <p className="text-red-800 text-xs sm:text-sm mb-2 sm:mb-3">
                  For urgent construction disputes requiring immediate attention, 
                  call our 24/7 emergency line for same-day response.
                </p>
                <a 
                  href="tel:+15551234567" 
                  className="inline-flex items-center justify-center bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors text-xs sm:text-sm w-full sm:w-auto"
                >
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Call Emergency Line: +1 (555) 123-4567
                </a>
              </div>
            </motion.div>
            
            {/* Right Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-lg sm:shadow-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#152543] mb-2">Send Us a Message</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>
                
                {isSubmitted ? (
                  // Success Message
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 sm:py-12"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4 sm:mb-6">
                      <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#152543] mb-3 sm:mb-4">Message Sent Successfully!</h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                      Thank you for contacting us. Our team will review your inquiry and 
                      get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#C9A227] font-semibold hover:text-[#b08e20] transition-colors text-sm sm:text-base"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  // Contact Form
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    {/* Enquiry Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">
                        Type of Enquiry
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {enquiryTypes.map((type) => {
                          const Icon = type.icon;
                          return (
                            <div key={type.value} className="relative">
                              <input
                                type="radio"
                                id={type.value}
                                name="enquiryType"
                                value={type.value}
                                checked={formData.enquiryType === type.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <label
                                htmlFor={type.value}
                                className={`flex flex-col items-center justify-center p-3 sm:p-4 border-2 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                                  formData.enquiryType === type.value
                                    ? 'border-[#C9A227] bg-[#C9A227]/10'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <Icon className={`w-4 h-4 sm:w-6 sm:h-6 mb-1 sm:mb-2 ${
                                  formData.enquiryType === type.value
                                    ? 'text-[#C9A227]'
                                    : 'text-gray-400'
                                }`} />
                                <span className="text-xs sm:text-sm font-medium text-center leading-tight">{type.label}</span>
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors text-sm sm:text-base"
                          placeholder="John Smith"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors text-sm sm:text-base"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    {/* Phone & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors text-sm sm:text-base"
                          placeholder="+44 20 7123 4567"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors text-sm sm:text-base"
                          placeholder="ABC Construction Ltd."
                        />
                      </div>
                    </div>
                    
                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors text-sm sm:text-base"
                        placeholder="Brief description of your inquiry"
                      />
                    </div>
                    
                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A227] focus:border-transparent transition-colors resize-none text-sm sm:text-base"
                        placeholder="Please provide details about your construction dispute or inquiry..."
                      />
                    </div>
                    
                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white py-3 sm:py-4 px-6 rounded-lg font-semibold hover:shadow-lg sm:hover:shadow-xl hover:shadow-[#C9A227]/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2 sm:mr-3"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                          Send Message
                        </>
                      )}
                    </button>
                    
                    <p className="text-center text-xs sm:text-sm text-gray-500">
                      By submitting this form, you agree to our Privacy Policy and Terms of Service.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#152543] mb-3 sm:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Common questions about contacting us and our services
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {[
              {
                question: 'How quickly will I receive a response?',
                answer: 'We respond to all inquiries within 24 hours. Emergency disputes receive immediate attention through our 24/7 hotline.'
              },
              {
                question: 'What information should I include in my inquiry?',
                answer: 'Please include details about your construction project, contract type, nature of dispute, and any relevant documentation.'
              },
              {
                question: 'Do you offer free consultations?',
                answer: 'Yes, we offer free initial consultations for construction disputes to assess your case and provide guidance.'
              },
              {
                question: 'Can I request a specific adjudicator?',
                answer: 'Yes, you can request specific adjudicators. Our team will match the most suitable expert based on your case requirements.'
              },
              {
                question: 'What are your service fees?',
                answer: 'Fees vary based on case complexity and services required. We provide transparent pricing after initial consultation.'
              },
              {
                question: 'Do you handle international disputes?',
                answer: 'Yes, we handle construction disputes worldwide with expertise in international arbitration and cross-border cases.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-200 hover:shadow-md sm:hover:shadow-lg transition-shadow"
              >
                <h4 className="text-base sm:text-lg font-bold text-[#152543] mb-2 sm:mb-3">{faq.question}</h4>
                <p className="text-gray-600 text-sm sm:text-base">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Location Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#152543] mb-4 sm:mb-6">Visit Our Office</h2>
              <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                Our London headquarters is conveniently located in the heart of the city's 
                construction and legal district. We welcome scheduled appointments and 
                consultations.
              </p>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227] mr-2 sm:mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Construction Adjudicators Ltd.</p>
                    <p className="text-gray-600 text-xs sm:text-sm">123 Construction Plaza</p>
                    <p className="text-gray-600 text-xs sm:text-sm">London EC1V 2NX, United Kingdom</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227] mr-2 sm:mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Appointment Hours</p>
                    <p className="text-gray-600 text-xs sm:text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="pt-3 sm:pt-4">
                  <a 
                    href="https://maps.google.com/?q=123+Construction+Plaza+London+EC1V+2NX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#152543] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-[#0F1A2F] transition-colors w-full sm:w-auto text-sm sm:text-base"
                  >
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[3/2] relative mt-4 lg:mt-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-[#152543] rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div className="text-gray-700 font-bold text-sm sm:text-base">Office Location</div>
                  <div className="text-gray-600 text-xs sm:text-sm">Interactive map would display here</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-[#152543] to-[#1a2f5a]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 lg:p-12 border border-white/20">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 flex items-center justify-center mb-4 sm:mb-6">
                <MessageSquare className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 text-center">
                Ready to Resolve Your Construction Dispute?
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto text-center">
                Contact us today for expert guidance and start the journey toward 
                fair and efficient dispute resolution.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a 
                  href="tel:+15551234567" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-lg sm:hover:shadow-xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Call Us Now
                </a>
                
                <a 
                  href="mailto:info@constructionadjudicators.com" 
                  className="bg-white/20 backdrop-blur-sm text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20 text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Email Us
                </a>
              </div>
              
              <div className="mt-6 sm:mt-8 text-white/60 text-xs sm:text-sm text-center">
                <p>24/7 Emergency Line: +1 (555) 123-4567</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}