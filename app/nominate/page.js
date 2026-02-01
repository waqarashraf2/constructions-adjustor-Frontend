// src/app/nominate/page.jsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Send, Users, Mail, Clock, CheckCircle, ExternalLink, MapPin, Shield, Calendar, Filter, ArrowRight, ArrowLeft, FileText, Building, User, Phone, Mail as MailIcon, PoundSterling, CreditCard, Lock, Check } from 'lucide-react';
import Link from 'next/link';

export default function NominatePage() {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    // Contract Details
    contractTitle: '',
    contractDate: '',
    contractLocation: '',
    
    // Referring Party
    referringName: '',
    referringPosition: '',
    referringOrg: '',
    referringAddress: '',
    referringPostCode: '',
    referringPhone: '',
    referringEmail: '',
    
    // Referring Party's Representative
    referringRepName: '',
    referringRepPosition: '',
    referringRepOrg: '',
    referringRepAddress: '',
    referringRepPostCode: '',
    referringRepPhone: '',
    referringRepEmail: '',
    
    // Responding Party
    respondingName: '',
    respondingPosition: '',
    respondingOrg: '',
    respondingAddress: '',
    respondingPostCode: '',
    respondingPhone: '',
    respondingEmail: '',
    
    // Contract Conditions
    isNominatingBody: '',
    isUnderScheme: '',
    
    // Dispute Details
    worksDescription: '',
    noticeDate: '',
    amountAtIssue: '',
    disputeDetails: '',
    
    // Payment Details
    paymentMethod: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
    cardholderName: '',
    
    // Payment Confirmation
    paymentConfirmed: false,
    signature: '',
    authorizedPosition: '',
    authorizedFor: ''
  });

  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const nextStep = () => {
    setFormStep(prev => Math.min(prev + 1, 6));
  };

  const prevStep = () => {
    setFormStep(prev => Math.max(prev - 1, 1));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setPaymentSuccess(true);
    setTimeout(() => {
      nextStep();
    }, 2000);
  };


  const mapToApiPayload = (data) => ({
  contract_title: data.contractTitle,
  contract_date: data.contractDate,
  contract_location: data.contractLocation,

  referring_name: data.referringName,
  referring_position: data.referringPosition,
  referring_org: data.referringOrg,
  referring_address: data.referringAddress,
  referring_post_code: data.referringPostCode,
  referring_phone: data.referringPhone,
  referring_email: data.referringEmail,

  responding_name: data.respondingName,
  responding_position: data.respondingPosition,
  responding_org: data.respondingOrg,
  responding_address: data.respondingAddress,
  responding_post_code: data.respondingPostCode,
  responding_phone: data.respondingPhone,
  responding_email: data.respondingEmail,

  is_nominating_body: !!data.isNominatingBody,
  is_under_scheme: !!data.isUnderScheme,

  works_description: data.worksDescription,
  notice_date: data.noticeDate,
  amount_at_issue: data.amountAtIssue,
  dispute_details: data.disputeDetails,

  payment_method: data.paymentMethod,
  payment_confirmed: data.paymentConfirmed,

  signature: data.signature,
  authorized_position: data.authorizedPosition,
  authorized_for: data.authorizedFor,
});

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const payload = mapToApiPayload(formData);

    const res = await fetch("https://testing.hivenarratives.com/api/v1/nomination", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Laravel validation error:", data);
      alert("❌ Submission failed. Check console.");
      return;
    }

    alert("✅ Nomination submitted successfully");
    setFormStep(1);

  } catch (error) {
    console.error("Network error:", error);
    alert("❌ Server not reachable");
  }
};


  const handleDownloadPDF = () => {
    const pdfUrl = 'https://www.constructionadjudicators.com/_files/ugd/3374a5_b63df692696f4b53b3a0b52e6da06904.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Adjudicator_Nomination_Form.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const steps = [
    {
      number: '01',
      title: 'Apply',
      description: 'Complete the application form to nominate an Adjudicator to deal with my dispute.',
      icon: ExternalLink,
      action: {
        text: 'Download Application Form',
        href: 'https://www.constructionadjudicators.com/_files/ugd/3374a5_b63df692696f4b53b3a0b52e6da06904.pdf',
        external: true
      }
    },
    {
      number: '02',
      title: 'Send',
      description: 'Send the completed application form by email and pay the adjudication fee of £480 (being £400 + VAT) electronically with the information provided on the form.',
      icon: Send
    },
    {
      number: '03',
      title: 'Match',
      description: 'Upon receipt of your application form and payment of the nomination fee, we will nominate an Adjudicator usually within three working days to deal with your dispute.',
      icon: Users
    },
    {
      number: '04',
      title: 'Notification',
      description: 'We will write to both parties (or their representatives) and notify them of the appointment of the Adjudicator.',
      icon: Mail
    },
    {
      number: '05',
      title: 'Adjudication',
      description: 'The Adjudicator will be in touch with both parties (or their representatives) to outline the procedure for dealing with your dispute.',
      icon: CheckCircle
    }
  ];

  const matchingFactors = [
    {
      title: 'Nature of Dispute',
      description: 'This will often determine if a lawyer, surveyor, architect, or other professionals are approached.',
      icon: Filter
    },
    {
      title: 'Geography',
      description: 'The geographic location of the works and parties involved in the dispute is another important factor.',
      icon: MapPin
    },
    {
      title: 'Conflict of Interest',
      description: 'Adjudicators with a known conflict of interest or potential conflict of interest will not be nominated.',
      icon: Shield
    },
    {
      title: 'Series of Adjudications',
      description: 'If the nomination is a series of adjudications under the same contract, we will nominate the most appropriate adjudicator.',
      icon: Calendar
    },
    {
      title: 'Representations',
      description: 'We reserve discretion in nominating Adjudicators. We will not be fettered or bound by representations.',
      icon: Users
    },
    {
      title: 'Availability',
      description: 'An Adjudicator\'s accepting of nomination may be subject to their work or holiday commitments.',
      icon: Clock
    }
  ];

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
    }
    return v;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[60vh] flex items-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        >
          {/* Dark overlay with low opacity */}
          <div className="absolute inset-0 bg-[#152543]/70"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#152543]/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Users className="w-5 h-5 text-[#C9A227]" />
              <span className="text-white/90 font-medium">Adjudicator Nomination</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Nominate an
              <span className="block text-[#C9A227]">Adjudicator</span>
            </h1>
            
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              A streamlined 6-step process to nominate qualified adjudicators for your construction disputes.
              Fast, fair, and professional matching service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Application Form Section - 6 Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
                Complete Application Form
              </h2>
              <p className="text-gray-600">
                Fill out this 6-step interactive form or download the PDF version above
              </p>
            </div>

            {/* Form Progress Bar - Updated for 6 steps */}
            <div className="mb-8">
              <div className="flex justify-between mb-4">
                {[1, 2, 3, 4, 5, 6].map((step) => (
                  <div key={step} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                      formStep >= step 
                        ? 'bg-gradient-to-br from-[#152543] to-[#1a2f5a] text-white' 
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {step}
                    </div>
                    <span className={`text-sm ${formStep >= step ? 'text-[#152543] font-semibold' : 'text-gray-400'}`}>
                      Step {step}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#152543] to-[#C9A227]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${((formStep - 1) / 5) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Multi-Step Form */}
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8 border border-gray-100">
              
              {/* Step 1: Contract Details */}
              {formStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <Building className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Contract Details</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Title of the Contract *
                      </label>
                      <input
                        type="text"
                        name="contractTitle"
                        value={formData.contractTitle}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Date of the Contract *
                      </label>
                      <input
                        type="date"
                        name="contractDate"
                        value={formData.contractDate}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-gray-700 mb-2 font-medium">
                        Location of the Contract *
                      </label>
                      <input
                        type="text"
                        name="contractLocation"
                        value={formData.contractLocation}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Referring Party */}
              {formStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <User className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Referring Party Details</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="referringName"
                      placeholder="Name *"
                      value={formData.referringName}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      name="referringPosition"
                      placeholder="Position"
                      value={formData.referringPosition}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      name="referringOrg"
                      placeholder="Organization *"
                      value={formData.referringOrg}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="tel"
                      name="referringPhone"
                      placeholder="Phone *"
                      value={formData.referringPhone}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                    <div className="md:col-span-2">
                      <input
                        type="text"
                        name="referringAddress"
                        placeholder="Address *"
                        value={formData.referringAddress}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <input
                      type="text"
                      name="referringPostCode"
                      placeholder="Post Code *"
                      value={formData.referringPostCode}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="email"
                      name="referringEmail"
                      placeholder="Email *"
                      value={formData.referringEmail}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 3: Dispute Details */}
              {formStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <FileText className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Dispute Details</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Brief Description of the Works *
                      </label>
                      <textarea
                        name="worksDescription"
                        value={formData.worksDescription}
                        onChange={handleInputChange}
                        required
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Date of Notice of Adjudication *
                        </label>
                        <input
                          type="date"
                          name="noticeDate"
                          value={formData.noticeDate}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          The Amount at Issue *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <PoundSterling className="w-5 h-5 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="amountAtIssue"
                            value={formData.amountAtIssue}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg"
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Brief Details of Matters in Dispute *
                      </label>
                      <textarea
                        name="disputeDetails"
                        value={formData.disputeDetails}
                        onChange={handleInputChange}
                        required
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Payment Method */}
              {formStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <CreditCard className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Payment Method</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Payment Method Selection */}
                    <div>
                      <label className="block text-gray-700 mb-4 font-medium text-lg">
                        Select Payment Method
                      </label>
                      <div className="grid md:grid-cols-2 gap-4">
                        <label className="relative">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="card"
                            checked={formData.paymentMethod === 'card'}
                            onChange={handleInputChange}
                            required
                            className="sr-only"
                          />
                          <div className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                            formData.paymentMethod === 'card'
                              ? 'border-[#C9A227] bg-[#C9A227]/10'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}>
                            <div className="flex items-center space-x-3">
                              <CreditCard className="w-6 h-6 text-gray-700" />
                              <div>
                                <div className="font-semibold text-gray-800">Credit/Debit Card</div>
                                <div className="text-sm text-gray-600">Pay instantly with your card</div>
                              </div>
                            </div>
                          </div>
                        </label>

                        <label className="relative">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="bank"
                            checked={formData.paymentMethod === 'bank'}
                            onChange={handleInputChange}
                            required
                            className="sr-only"
                          />
                          <div className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                            formData.paymentMethod === 'bank'
                              ? 'border-[#C9A227] bg-[#C9A227]/10'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}>
                            <div className="flex items-center space-x-3">
                              <Building className="w-6 h-6 text-gray-700" />
                              <div>
                                <div className="font-semibold text-gray-800">Bank Transfer</div>
                                <div className="text-sm text-gray-600">Manual bank transfer</div>
                              </div>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Card Details - Only show if card selected */}
                    {formData.paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                          <div className="flex items-center space-x-2 text-blue-800 mb-2">
                            <Lock className="w-4 h-4" />
                            <span className="font-medium">Secure Payment</span>
                          </div>
                          <p className="text-blue-700 text-sm">
                            Your payment information is encrypted and secure. We use industry-standard SSL encryption.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-gray-700 mb-2 font-medium">
                              Cardholder Name *
                            </label>
                            <input
                              type="text"
                              name="cardholderName"
                              value={formData.cardholderName}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  cardholderName: e.target.value.toUpperCase()
                                }));
                              }}
                              required
                              placeholder="JOHN SMITH"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent uppercase"
                            />
                          </div>

                          <div>
                            <label className="block text-gray-700 mb-2 font-medium">
                              Card Number *
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                name="cardNumber"
                                value={formData.cardNumber}
                                onChange={(e) => {
                                  const formatted = formatCardNumber(e.target.value);
                                  setFormData(prev => ({
                                    ...prev,
                                    cardNumber: formatted
                                  }));
                                }}
                                required
                                maxLength="19"
                                placeholder="1234 5678 9012 3456"
                                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <CreditCard className="w-5 h-5 text-gray-400" />
                              </div>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-gray-700 mb-2 font-medium">
                                Expiry Date (MM/YY) *
                              </label>
                              <input
                                type="text"
                                name="cardExpiry"
                                value={formData.cardExpiry}
                                onChange={(e) => {
                                  const formatted = formatExpiryDate(e.target.value);
                                  setFormData(prev => ({
                                    ...prev,
                                    cardExpiry: formatted
                                  }));
                                }}
                                required
                                maxLength="5"
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                              />
                            </div>

                            <div>
                              <label className="block text-gray-700 mb-2 font-medium">
                                CVC *
                              </label>
                              <div className="relative">
                                <input
                                  type="text"
                                  name="cardCVC"
                                  value={formData.cardCVC}
                                  onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, '');
                                    setFormData(prev => ({
                                      ...prev,
                                      cardCVC: value.slice(0, 4)
                                    }));
                                  }}
                                  required
                                  maxLength="4"
                                  placeholder="123"
                                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                  <Lock className="w-5 h-5 text-gray-400" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Payment Success Message */}
                        {paymentSuccess && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-green-50 border border-green-200 rounded-lg p-4"
                          >
                            <div className="flex items-center space-x-3 text-green-800">
                              <Check className="w-6 h-6 text-green-600" />
                              <div>
                                <div className="font-semibold">Payment Successful!</div>
                                <div className="text-sm">£480.00 has been processed successfully.</div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    )}

                    {/* Bank Transfer Details - Only show if bank selected */}
                    {formData.paymentMethod === 'bank' && (
                      <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                        <h4 className="text-lg font-bold text-yellow-900 mb-2">Bank Transfer Information</h4>
                        <p className="text-yellow-800 mb-4">
                          The nomination fee is £480 (being £400 + VAT). Payment must be made electronically to:
                        </p>
                        <div className="bg-white p-4 rounded-lg">
                          <p className="text-gray-700"><strong>Beneficiary:</strong> ConstructionAdjudicators.com</p>
                          <p className="text-gray-700"><strong>Sort Code:</strong> 40-03-04</p>
                          <p className="text-gray-700"><strong>Account Number:</strong> 01818686</p>
                          <p className="text-gray-700 mt-2"><strong>Reference:</strong> Please use your company name</p>
                        </div>
                      </div>
                    )}

                    {/* Payment Amount Summary */}
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <h4 className="text-lg font-bold text-gray-800 mb-4">Payment Summary</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nomination Fee</span>
                          <span className="font-medium">£400.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">VAT (20%)</span>
                          <span className="font-medium">£80.00</span>
                        </div>
                        <div className="border-t border-gray-300 pt-2 mt-2">
                          <div className="flex justify-between">
                            <span className="font-bold text-lg">Total Amount</span>
                            <span className="font-bold text-lg text-[#152543]">£480.00</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 5: Payment Confirmation */}
              {formStep === 5 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <Shield className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Payment Confirmation</h3>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                      <div className="flex items-center space-x-3 mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                        <div>
                          <h4 className="text-lg font-bold text-green-900">Payment Verified</h4>
                          <p className="text-green-800 text-sm">
                            {formData.paymentMethod === 'card' 
                              ? 'Your card payment of £480 has been successfully processed.'
                              : 'Please ensure you have completed the bank transfer of £480.'
                            }
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="flex items-start space-x-3">
                          <input
                            type="checkbox"
                            name="paymentConfirmed"
                            checked={formData.paymentConfirmed}
                            onChange={handleInputChange}
                            required
                            className="w-5 h-5 text-[#152543] rounded mt-1"
                          />
                          <span className="text-gray-700">
                            I confirm that the nomination fee of £480 has been paid {formData.paymentMethod === 'card' ? 'via card' : 'via bank transfer'} and all information provided is accurate to the best of my knowledge.
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                      <h4 className="text-lg font-bold text-blue-900 mb-2">Next Steps</h4>
                      <ul className="space-y-2 text-blue-800">
                        <li className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>We will nominate an adjudicator within 3 working days</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Both parties will be notified of the appointment</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>The adjudicator will contact you to outline the procedure</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 6: Signature */}
              {formStep === 6 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <FileText className="w-8 h-8 text-[#C9A227]" />
                    <h3 className="text-2xl font-bold text-[#152543]">Signature & Submission</h3>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Signature *
                      </label>
                      <input
                        type="text"
                        name="signature"
                        value={formData.signature}
                        onChange={handleInputChange}
                        required
                        placeholder="Your full name as signature"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Position *
                      </label>
                      <input
                        type="text"
                        name="authorizedPosition"
                        value={formData.authorizedPosition}
                        onChange={handleInputChange}
                        required
                        placeholder="Your position"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Authorized to sign for and on behalf of *
                      </label>
                      <input
                        type="text"
                        name="authorizedFor"
                        value={formData.authorizedFor}
                        onChange={handleInputChange}
                        required
                        placeholder="Company/Organization name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#152543] focus:border-transparent"
                      />
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <div className="flex items-center space-x-3 mb-3">
                        <Lock className="w-6 h-6 text-[#152543]" />
                        <h4 className="text-lg font-bold text-gray-800">Data Protection</h4>
                      </div>
                      <p className="text-gray-600 text-sm">
                        The information you provide will be used solely for the purpose of nominating an adjudicator 
                        and will be processed in accordance with our Privacy Policy. By submitting this form, you 
                        consent to the processing of your personal data as described.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Form Navigation */}
              <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
                {formStep > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center space-x-2 text-[#152543] hover:text-[#C9A227] transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <div></div>
                )}

                {formStep < 6 ? (
                  <button
                    type="button"
                    onClick={formStep === 4 ? handlePayment : nextStep}
                    className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
                  >
                    <span>{formStep === 4 ? 'Process Payment' : 'Next Step'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl hover:shadow-[#C9A227]/30 transition-all"
                  >
                    Submit Application
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 5-Step Process Section - ORIGINAL DESIGN */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              A 5-Step Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple and efficient process to nominate the right adjudicator for your dispute
            </p>
          </motion.div>

          {/* Process Timeline - ORIGINAL DESIGN */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200 hidden lg:block"></div>
            
            {/* Process Steps */}
            <div className="space-y-12 lg:space-y-0">
              {steps.map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Step Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#152543] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                          {process.number}
                        </div>
                        <process.icon className="w-8 h-8 text-[#152543]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#152543] mb-2">{process.title}</h3>
                      <p className="text-gray-600 mb-4">{process.description}</p>
                      
                      {/* Download button for Step 1 */}
                      {process.action && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleDownloadPDF}
                          className="inline-flex items-center bg-gradient-to-r from-[#152543] to-[#1a2f5a] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          {process.action.text}
                        </motion.button>
                      )}
                      
                      {/* Special info for Step 2 */}
                      {index === 1 && (
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                          <p className="text-blue-800 font-semibold">
                            Adjudication Fee: £480
                            <span className="block text-sm text-blue-600 font-normal">(£400 + VAT)</span>
                          </p>
                        </div>
                      )}
                      
                      {/* Special info for Step 3 */}
                      {index === 2 && (
                        <div className="mt-4 flex items-center space-x-2 text-green-600">
                          <Clock className="w-4 h-4" />
                          <span className="font-medium">Usually within 3 working days</span>
                        </div>
                      )}
                    </motion.div>
                  </div>
                  
                  {/* Step Dot */}
                  <div className="hidden lg:block relative">
                    <div className="w-6 h-6 rounded-full bg-white border-4 border-[#152543] shadow-lg"></div>
                  </div>
                  
                  {/* Empty space for alignment */}
                  <div className="lg:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Matching Process Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              How Our Matching Works
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our primary role is to nominate an adjudicator who is suitable and free from any conflict of interest. 
              In undertaking the task, we consider the following six factors.
            </p>
          </motion.div>
          
          {/* Matching Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {matchingFactors.map((factor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 h-full border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#152543]/10 to-[#C9A227]/10 flex items-center justify-center mb-6 group-hover:from-[#152543]/20 group-hover:to-[#C9A227]/20 transition-all">
                    <factor.icon className="w-7 h-7 text-[#152543]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#152543] mb-4">{factor.title}</h3>
                  <p className="text-gray-600">{factor.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#152543] to-[#1a2f5a]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl p-12 lg:p-16 border border-white/20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Start the Nomination Process Today
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Get your construction dispute resolved efficiently by nominating a qualified adjudicator through our streamlined process.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownloadPDF}
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Application Form
                </motion.button>
                
                <Link 
                  href="/contact" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Contact Us for Questions
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}