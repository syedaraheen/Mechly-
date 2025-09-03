'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Car, 
  Wrench, 
  Phone, 
  MapPin, 
  Clock, 
  Shield, 
  Star,
  MessageCircle,
  Send,
  AlertTriangle
} from 'lucide-react'
import AIAssistant from '../components/AIAssistant'

export default function HomePage() {
  const [showAIAssistant, setShowAIAssistant] = useState(false)

  const services = [
    {
      icon: <Car className="w-8 h-8 text-mechly-600" />,
      title: "Flat Tire",
      description: "Quick tire replacement or repair on the spot"
    },
    {
      icon: <Wrench className="w-8 h-8 text-mechly-600" />,
      title: "Jump Start",
      description: "Get your battery running again quickly"
    },
    {
      icon: <Phone className="w-8 h-8 text-mechly-600" />,
      title: "Emergency Fuel",
      description: "Fuel delivery when you're running on empty"
    },
    {
      icon: <MapPin className="w-8 h-8 text-mechly-600" />,
      title: "Towing Service",
      description: "Professional towing to nearest garage"
    }
  ]

  const features = [
    {
      icon: <Clock className="w-6 h-6 text-mechly-500" />,
      title: "24/7 Availability",
      description: "Help whenever you need it, day or night"
    },
    {
      icon: <MapPin className="w-6 h-6 text-mechly-500" />,
      title: "Smart GPS Location",
      description: "AI automatically detects your location with high accuracy"
    },
    {
      icon: <Shield className="w-6 h-6 text-mechly-500" />,
      title: "Verified Providers",
      description: "All mechanics are background-checked and insured"
    },
    {
      icon: <Star className="w-6 h-6 text-mechly-500" />,
      title: "Real-time Updates",
      description: "Track your help on the way with live ETA"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand Name */}
            <div className="flex items-center gap-6">
              <img 
                src="/Mechly_logo.png" 
                alt="Mechly Logo" 
                className="w-24 h-24 object-contain logo-image-header"
              />
              <span 
                className="font-brand text-6xl font-bold text-blue-900"
                style={{ fontFamily: 'Pacifico, cursive', fontWeight: 400 }}
              >
                Mechly
              </span>
            </div>
            
            {/* Navigation Buttons */}
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                How It Works
              </button>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                Services
              </button>
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                Features
              </button>
              <button 
                onClick={() => setShowAIAssistant(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Get Help Now
              </button>
            </nav>
            
            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-gray-700 hover:text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/Hero_section_video.mp4" type="video/mp4" />
        </video>
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="flex justify-center">
            {/* Content */}
            <div className="max-w-4xl text-center space-y-8">
              {/* Main Headline */}
              <div className="space-y-6">
                                <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white drop-shadow-2xl">Your Roadside </span>
                
                  <span className="text-blue-300 drop-shadow-xl">Companion</span>
                </h1>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 max-w-2xl mx-auto">
                  <p className="text-xl text-white leading-relaxed font-medium">
                    AI-powered roadside assistance that connects you with verified mechanics and towing services instantly.
                  </p>
                </div>
              </div>
              
              {/* Feature Icons */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 max-w-2xl mx-auto">
                <div className="flex flex-wrap justify-center gap-8">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400/30 to-blue-600/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-white drop-shadow-lg">24/7 Available</span>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400/30 to-green-600/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-white drop-shadow-lg">Verified Providers</span>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400/30 to-purple-600/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-white drop-shadow-lg">AI Powered</span>
                  </div>
                </div>
              </div>
              

            </div>
            

          </div>
        </div>
      </section>

      {/* Floating AI Assistant Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setShowAIAssistant(true)}
          className="w-36 h-36 bg-white hover:bg-gray-50 text-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 flex items-center justify-center border-2 border-gray-200"
        >
          <img 
            src="/help.gif" 
            alt="Help" 
            className="w-24 h-24 object-contain"
          />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-white">!</span>
          </div>
        </button>
      </div>

      {/* How It Works */}
      <section id="how-it-works" className="py-40 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-display">
              Three simple steps to get you back on the road
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Tell Us What Happened",
                description: "Chat with our AI assistant in plain English. No forms, no confusion.",
                icon: <MessageCircle className="w-12 h-12 text-mechly-600" />
              },
              {
                step: "2",
                title: "AI Finds the Right Help",
                description: "Our AI analyzes your situation and matches you with the best nearby service.",
                icon: <Wrench className="w-12 h-12 text-mechly-600" />
              },
              {
                step: "3",
                title: "Help Arrives Fast",
                description: "Get real-time updates and watch your help arrive with live tracking.",
                icon: <Car className="w-12 h-12 text-mechly-600" />
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-mechly-100 rounded-full flex items-center justify-center mx-auto">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-mechly-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-40 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl font-bold text-blue-900 mb-4 font-display">Services We Provide</h2>
            <p className="text-xl text-blue-800 max-w-2xl mx-auto font-display">
              From flat tires to emergency towing, we've got you covered
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-xl shadow-lg p-6 border border-blue-200 text-center hover:scale-105 cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2 font-display">{service.title}</h3>
                <p className="text-blue-800">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-40 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl font-bold text-blue-900 mb-4 font-display">Why Choose Mechly?</h2>
            <p className="text-xl text-blue-800 max-w-2xl mx-auto font-display">
              We're not just another roadside service - we're your smart companion
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2 font-display">{feature.title}</h3>
                <p className="text-blue-800">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Modal */}
      {showAIAssistant && (
        <AIAssistant 
          isOpen={showAIAssistant} 
          onClose={() => setShowAIAssistant(false)} 
        />
      )}
    </div>
  )
} 