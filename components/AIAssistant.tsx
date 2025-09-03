'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Send, 
  MapPin, 
  Car, 
  Wrench, 
  Phone, 
  Clock,
  User,
  Bot,
  Loader2,
  AlertCircle,
  CheckCircle,
  Star,
  Navigation,
  MapPinIcon,
  Map
} from 'lucide-react'
import LocationMap from './LocationMap'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  metadata?: {
    serviceType?: string
    location?: string
    coordinates?: { lat: number; lng: number }
    urgency?: 'low' | 'medium' | 'high'
    estimatedTime?: string
    estimatedCost?: string
    type?: string
    providers?: ServiceProvider[]
  }
}

interface LocationData {
  coordinates: { lat: number; lng: number }
  address: string
  accuracy: number
}

interface ServiceProvider {
  id: string
  name: string
  service: string
  rating: number
  distance: string
  eta: string
  price: string
  available: boolean
}

interface AIAssistantProps {
  isOpen: boolean
  onClose: () => void
}

export default function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "👋 Hi! I'm Mechly, your roadside companion. I'm here to help you get back on the road quickly and safely.\n\nTo find the best nearby help, I can:\n• Use your GPS location automatically\n• Find nearby mechanic shops and service providers\n• Give you real-time estimates and contact info\n\nJust click the '📍 Get My Location' button below, or tell me what happened with your vehicle!",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentStep, setCurrentStep] = useState<'chat' | 'location' | 'providers' | 'booking'>('chat')
  const [userLocation, setUserLocation] = useState<string>('')
  const [selectedService, setSelectedService] = useState<string>('')

  const [isLoading, setIsLoading] = useState(false)
  const [locationData, setLocationData] = useState<LocationData | null>(null)
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'prompt' | 'unknown'>('unknown')
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [providers, setProviders] = useState<ServiceProvider[]>([])
  const [sessionId, setSessionId] = useState<string>('')
  const [mapMarkers, setMapMarkers] = useState<Array<{
    id: string
    position: { lat: number; lng: number }
    title: string
    type: 'user' | 'mechanic'
  }>>([])
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const detectServiceType = (text: string): string => {
    const lowerText = text.toLowerCase()
    
    if (lowerText.includes('tire') || lowerText.includes('flat') || lowerText.includes('puncture')) {
      return 'flat_tire'
    } else if (lowerText.includes('battery') || lowerText.includes('jump') || lowerText.includes('start')) {
      return 'jump_start'
    } else if (lowerText.includes('fuel') || lowerText.includes('gas') || lowerText.includes('empty')) {
      return 'emergency_fuel'
    } else if (lowerText.includes('tow') || lowerText.includes('breakdown') || lowerText.includes('engine')) {
      return 'towing'
    } else if (lowerText.includes('lock') || lowerText.includes('keys') || lowerText.includes('locked')) {
      return 'lockout'
    }
    
    return 'general'
  }

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'flat_tire': return <Car className="w-5 h-5 text-emergency-500" />
      case 'jump_start': return <Wrench className="w-5 h-5 text-mechly-500" />
      case 'emergency_fuel': return <Phone className="w-5 h-5 text-mechly-500" />
      case 'towing': return <MapPin className="w-5 h-5 text-mechly-500" />
      default: return <Wrench className="w-5 h-5 text-mechly-500" />
    }
  }

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'flat_tire': return 'Flat Tire Service'
      case 'jump_start': return 'Jump Start Service'
      case 'emergency_fuel': return 'Emergency Fuel Delivery'
      case 'towing': return 'Towing Service'
      case 'lockout': return 'Lockout Service'
      default: return 'Roadside Assistance'
    }
  }

  // GPS Location Functions
  const getCurrentLocation = (): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'))
        return
      }

      const options = {
        enableHighAccuracy: true,
        timeout: 20000, // Increased timeout for better accuracy
        maximumAge: 0 // Force fresh location data, no cache
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude, accuracy } = position.coords
          
          try {
            // Try multiple reverse geocoding services for better accuracy
            const address = await reverseGeocode(latitude, longitude)
            
            resolve({
              coordinates: { lat: latitude, lng: longitude },
              address,
              accuracy
            })
          } catch (error) {
            // If reverse geocoding fails, still return coordinates
            resolve({
              coordinates: { lat: latitude, lng: longitude },
              address: `Exact coordinates: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
              accuracy
            })
          }
        },
        (error) => {
          reject(error)
        },
        options
      )
    })
  }

  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    try {
      // Try Google Geocoding API first if available
      const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
      
      if (googleApiKey) {
        try {
          const googleResponse = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleApiKey}&result_type=street_address|route|neighborhood|sublocality`
          )
          
          if (googleResponse.ok) {
            const googleData = await googleResponse.json()
            
            if (googleData.results && googleData.results.length > 0) {
              // Look for the most specific address result
              let bestResult = googleData.results[0]
              
              // Prefer results with street addresses or routes
              for (const result of googleData.results) {
                const hasStreetAddress = result.types.includes('street_address')
                const hasRoute = result.types.includes('route')
                const hasNeighborhood = result.types.includes('neighborhood')
                
                if (hasStreetAddress || hasRoute || hasNeighborhood) {
                  bestResult = result
                  break
                }
              }
              
              // For Bahria Town, try to get more specific location
              let address = bestResult.formatted_address
              
              // If it's Bahria Town, try to extract phase information
              if (address.toLowerCase().includes('bahria town')) {
                // Look for phase information in address components
                for (const component of bestResult.address_components) {
                  if (component.types.includes('sublocality_level_1') || 
                      component.types.includes('sublocality_level_2')) {
                    if (component.long_name.toLowerCase().includes('phase')) {
                      address = component.long_name + ', Bahria Town, Rawalpindi'
                      break
                    }
                  }
                }
              }
              
              return address
            }
          }
        } catch (googleError) {
          console.log('Google Geocoding failed, falling back to OpenStreetMap')
        }
      }
      
      // Fallback to OpenStreetMap Nominatim API
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=20&addressdetails=1&extratags=1`,
        {
          headers: {
            'User-Agent': 'Mechly-Roadside-Assistance/1.0'
          }
        }
      )
      
      if (!response.ok) {
        throw new Error('Reverse geocoding failed')
      }
      
      const data = await response.json()
      
      if (data.display_name) {
        // Try to get more specific address details
        const address = data.address || {}
        let specificAddress = ''
        
        // Build address from most specific to general
        if (address.house_number && address.road) {
          specificAddress = `${address.house_number} ${address.road}`
        } else if (address.road) {
          specificAddress = address.road
        } else if (address.suburb) {
          specificAddress = address.suburb
        } else {
          // Fallback to first few parts of display_name
          specificAddress = data.display_name.split(',').slice(0, 2).join(', ')
        }
        
        // Add city/area info
        if (address.city || address.town || address.village) {
          const city = address.city || address.town || address.village
          specificAddress += `, ${city}`
        }
        
        // Add state/region if available
        if (address.state) {
          specificAddress += `, ${address.state}`
        }
        
        return specificAddress || data.display_name.split(',').slice(0, 3).join(', ')
      }
      
      return `Exact location: ${lat.toFixed(6)}, ${lng.toFixed(6)}`
    } catch (error) {
      console.error('Reverse geocoding error:', error)
      return `Exact coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}`
    }
  }

  const requestLocationPermission = async () => {
    setIsGettingLocation(true)
    
    try {
      const location = await getCurrentLocation()
      setLocationData(location)
      setUserLocation(location.address)
      setLocationPermission('granted')
      
      // Update map markers with user location
      setMapMarkers([{
        id: 'user',
        position: location.coordinates,
        title: 'Your Location',
        type: 'user'
      }])
      
      // Add location message to chat
      const locationMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: `📍 Excellent! I've successfully detected your location:\n\n📍 ${location.address}\n🎯 Accuracy: ${Math.round(location.accuracy)} meters\n📊 Coordinates: ${location.coordinates.lat.toFixed(6)}, ${location.coordinates.lng.toFixed(6)}\n\nNow I'm searching for the best nearby service providers who can help with your ${getServiceName(selectedService).toLowerCase()}. This will just take a moment...`,
        timestamp: new Date(),
        metadata: {
          coordinates: location.coordinates,
          location: location.address
        }
      }
      
      setMessages(prev => [...prev, locationMessage])
      
      // Automatically proceed to find providers if we have a service selected
      if (selectedService) {
        setTimeout(() => {
          handleLocationConfirm()
        }, 1000)
      }
      
    } catch (error) {
      console.error('Location error:', error)
      setLocationPermission('denied')
      
      let errorMessage = ''
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access was denied. Please enable location permissions in your browser settings or use the map to select your location."
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable. Please use the map to select your location or enter your address manually."
            break
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Please use the map to select your location or try again."
            break
          default:
            errorMessage = "Unable to get your location. Please use the map to select your location or enter your address manually."
        }
    } else {
        errorMessage = "Unable to get your location. Please use the map to select your location or enter your address manually."
      }
      
      const errorMsg: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: `❌ ${errorMessage}`,
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsGettingLocation(false)
    }
  }

  const handleMapLocationSelect = (location: { lat: number; lng: number; address: string }) => {
    const newLocationData: LocationData = {
      coordinates: { lat: location.lat, lng: location.lng },
      address: location.address,
      accuracy: 5 // Assume high accuracy for map selection
    }
    
    setLocationData(newLocationData)
    setUserLocation(location.address)
    setLocationPermission('granted')
    
    // Update map markers
    setMapMarkers([{
      id: 'user',
      position: location,
      title: 'Your Selected Location',
      type: 'user'
    }])
    
    // Add confirmation message
    const confirmationMessage: Message = {
      id: Date.now().toString(),
      type: 'assistant',
      content: `📍 Perfect! You've selected your location on the map:\n\n📍 ${location.address}\n📊 Coordinates: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}\n\nNow I'll find the best nearby service providers for your ${getServiceName(selectedService).toLowerCase()}.`,
      timestamp: new Date(),
      metadata: {
        coordinates: { lat: location.lat, lng: location.lng },
        location: location.address
      }
    }
    
    setMessages(prev => [...prev, confirmationMessage])
    
    // Automatically proceed to find providers
    if (selectedService) {
      setTimeout(() => {
        handleLocationConfirm()
      }, 1000)
    }
  }

  const getAIResponse = async (userMessage: string) => {
    setIsTyping(true)
    
    try {
      const serviceType = detectServiceType(userMessage)
      const serviceName = getServiceName(serviceType)
      
      // Handle follow-up questions during booking step
      if (currentStep === 'booking') {
        // Prepare request for LangChain + Gemini API with booking context
        const requestBody = {
          message: userMessage,
          location: locationData ? {
            coordinates: locationData.coordinates,
            address: locationData.address,
            accuracy: locationData.accuracy
          } : null,
          serviceType: selectedService,
          context: 'booking_followup'
        }

        const response = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        })

        if (!response.ok) {
          throw new Error('Failed to get AI response')
        }

        const data = await response.json()
        
        const aiMessage: Message = {
          id: Date.now().toString(),
          type: 'assistant',
          content: data.message,
          timestamp: new Date()
        }
        
        setMessages(prev => [...prev, aiMessage])
        setIsTyping(false)
        return
      }
      
      // If user is describing a problem and we don't have location yet, request it
      if (serviceType !== 'general' && !locationData) {
        setSelectedService(serviceType)
        
        // First, acknowledge their problem
        const acknowledgmentMessage: Message = {
          id: Date.now().toString(),
          type: 'assistant',
          content: `I understand you're having trouble with ${serviceName.toLowerCase()}. That must be frustrating! Let me help you find nearby assistance.\n\nI'll need to access your GPS location to find the closest service providers. This will help me give you the most accurate recommendations and fastest response times.`,
      timestamp: new Date(),
      metadata: {
        serviceType,
        urgency: 'medium'
          }
        }
        
        setMessages(prev => [...prev, acknowledgmentMessage])
        setCurrentStep('location')
        
        // Automatically request location permission after a short delay
        setTimeout(() => {
          requestLocationPermission()
        }, 1500)
        
        setIsTyping(false)
        return
      }
      
      // Prepare request for LangChain + Gemini API
      const requestBody = {
        message: userMessage,
        location: locationData ? {
          coordinates: locationData.coordinates,
          address: locationData.address,
          accuracy: locationData.accuracy
        } : null,
        serviceType: serviceType !== 'general' ? serviceType : undefined,
        sessionId: sessionId
      }

      // Call the LangChain + Gemini API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await response.json()
      
      // Store session ID for future requests
      if (data.sessionId && !sessionId) {
        setSessionId(data.sessionId)
      }
      
      // Gemini now searches the internet for real mechanic shops
      // Add the AI response message with real search results
      const aiMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: data.message,
        timestamp: new Date(),
        metadata: {
          serviceType,
          urgency: 'medium',
          location: data.location?.address,
          coordinates: data.location?.coordinates
        }
      }
      setMessages(prev => [...prev, aiMessage])
      
    } catch (error) {
      console.error('Error getting AI response:', error)
      
      // Fallback to basic response
      const fallbackMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "I'm having trouble connecting to my AI system right now. Let me help you manually. What specific problem are you experiencing with your vehicle?",
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
    setIsTyping(false)
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    
    await getAIResponse(inputValue)
  }

  const handleLocationConfirm = async () => {
    const locationToUse = locationData?.address || userLocation.trim()
    if (!locationToUse) return
    
    setIsLoading(true)
    
    try {
      // Use LangChain + Gemini to find nearby mechanic shops
      const requestBody = {
        message: `I need help with ${getServiceName(selectedService)}. Please find nearby mechanic shops.`,
        location: locationData ? {
          coordinates: locationData.coordinates,
          address: locationData.address,
          accuracy: locationData.accuracy
        } : {
          coordinates: { lat: 0, lng: 0 }, // Fallback for manual address
          address: locationToUse,
          accuracy: 1000
        },
        serviceType: selectedService,
        sessionId: sessionId
      }

      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await response.json()
      
      // Store session ID for future requests
      if (data.sessionId && !sessionId) {
        setSessionId(data.sessionId)
      }
      
      // Gemini now searches the internet for real mechanic shops
      // Add the AI response message with real search results
      const responseMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: data.message,
        timestamp: new Date(),
        metadata: {
          location: locationToUse,
          coordinates: locationData?.coordinates
        }
      }
      setMessages(prev => [...prev, responseMessage])
      
    } catch (error) {
      console.error('Error getting mechanic shops:', error)
      
      // Fallback to basic response
      const fallbackMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "I'm having trouble finding nearby mechanic shops right now. Please try again or contact emergency services if this is urgent.",
      timestamp: new Date()
    }
    
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleProviderSelect = (provider: ServiceProvider) => {
    setCurrentStep('booking')
    
    const responseMessage: Message = {
      id: Date.now().toString(),
      type: 'assistant',
      content: `Great choice! I'm connecting you with ${provider.name}. They'll be there in ${provider.eta} and the estimated cost is ${provider.price}. I'm sending them your location and service details now.\n\nIs there anything else I can help you with while you wait?`,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, responseMessage])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleGetMyLocation = async () => {
    setIsGettingLocation(true)
    
    // Clear any previous location data to force fresh detection
    setLocationData(null)
    setUserLocation('')
    
    try {
      const location = await getCurrentLocation()
      
      // Always populate the text input with location information
      const cleanAddress = location.address.trim()
      const locationMessage = `📍 My current location is: ${cleanAddress} Coordinates: ${location.coordinates.lat.toFixed(6)}, ${location.coordinates.lng.toFixed(6)} Accuracy: ${Math.round(location.accuracy)} meters Please find nearby mechanic shops for me.`
      
      // Set the location message in the input field
      setInputValue(locationMessage)
      
      // Store the location data for the AI to use
      setLocationData(location)
      setUserLocation(location.address)
      setLocationPermission('granted')
      
      // Focus the input field so user can see the populated text
      if (inputRef.current) {
        inputRef.current.focus()
      }
      
    } catch (error) {
      console.error('Location error:', error)
      
      // Even on error, show map for manual selection
      setShowMap(true)
      
      const errorMsg: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: `❌ Unable to get your location automatically. Please use the map below to select your exact location.`,
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsGettingLocation(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-blue-200">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-300 to-blue-400 rounded-full flex items-center justify-center">
                <img src="/Mechly_logo.png" alt="Mechly Logo" className="w-18 h-18 object-contain logo-image-assistant" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-blue-900">Mechly AI Assistant</h3>
                <p className="text-sm text-blue-600">Your roadside companion</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-96">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.type === 'assistant' && (
                  <div className="w-8 h-8 bg-mechly-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-mechly-600" />
                  </div>
                )}
                
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-mechly-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="whitespace-pre-line">{message.content}</div>
                  {message.metadata?.serviceType && (
                    <div className="mt-2 flex items-center gap-2 text-sm opacity-80">
                      {getServiceIcon(message.metadata.serviceType)}
                      <span>{getServiceName(message.metadata.serviceType)}</span>
                    </div>
                  )}
                  
                  {/* Render providers if this message contains them */}
                  {message.metadata?.type === 'providers' && message.metadata?.providers && (
                    <div className="mt-3 space-y-2">
                      {message.metadata.providers.map((provider) => (
                        <div
                          key={provider.id}
                          className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
                          onClick={() => handleProviderSelect(provider)}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-gray-900">{provider.name}</h4>
                              <p className="text-sm text-gray-600">{provider.service}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center">
                                  <span className="text-yellow-500">★</span>
                                  <span className="text-sm text-gray-600 ml-1">{provider.rating}</span>
                                </div>
                                <span className="text-sm text-gray-500">•</span>
                                <span className="text-sm text-gray-600">{provider.distance}</span>
                                <span className="text-sm text-gray-500">•</span>
                                <span className="text-sm text-gray-600">{provider.eta}</span>
                              </div>
                              <p className="text-sm font-medium text-mechly-600 mt-1">{provider.price}</p>
                            </div>
                            <div className="flex items-center">
                              {provider.available ? (
                                <span className="text-green-600 text-sm">✓ Available</span>
                              ) : (
                                <span className="text-red-600 text-sm">✗ Busy</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-mechly-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 bg-mechly-100 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-mechly-600" />
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-mechly-600" />
                    <span className="text-gray-600">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Location Input */}
          {currentStep === 'location' && (
            <div className="p-6 border-t border-gray-200">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 font-display">
                    {locationData ? 'Location detected' : 'Confirm your location'}
                </label>
                  <button
                    onClick={() => setShowMap(!showMap)}
                    className="flex items-center gap-1 px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                  >
                    <Map className="w-3 h-3" />
                    {showMap ? 'Hide Map' : 'Show Map'}
                  </button>
                </div>
                
                {/* GPS Location Button */}
                {!locationData && (
                  <div className="mb-4">
                    <button
                      onClick={requestLocationPermission}
                      disabled={isGettingLocation}
                      className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
                    >
                      {isGettingLocation ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Getting your location...</span>
                        </>
                      ) : (
                        <>
                          <Navigation className="w-5 h-5" />
                          <span>Use GPS Location</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Allow location access for automatic detection
                    </p>
                  </div>
                )}
                
                {/* Retry GPS Button for poor accuracy */}
                {locationData && locationData.accuracy > 100 && (
                  <div className="mb-4">
                    <button
                      onClick={requestLocationPermission}
                      disabled={isGettingLocation}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                    >
                      {isGettingLocation ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Getting better location...</span>
                        </>
                      ) : (
                        <>
                          <Navigation className="w-4 h-4" />
                          <span>Try GPS Again (Low Accuracy)</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
                
                {/* Location Display */}
                {locationData && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="w-4 h-4" />
                        <span className="font-medium">Location detected</span>
                      </div>
                      <button
                        onClick={() => {
                          setLocationData(null)
                          setUserLocation('')
                        }}
                        className="text-xs text-green-600 hover:text-green-800 underline"
                      >
                        Not accurate?
                      </button>
                    </div>
                    <p className="text-sm text-green-700 mt-1">{locationData.address}</p>
                    <p className="text-xs text-green-600 mt-1">
                      Accuracy: {Math.round(locationData.accuracy)} meters
                      {locationData.accuracy > 100 && (
                        <span className="text-orange-600 ml-2">⚠️ Low accuracy</span>
                      )}
                    </p>
                  </div>
                )}
                
                {/* Manual Location Input */}
                <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userLocation}
                    onChange={(e) => setUserLocation(e.target.value)}
                      placeholder="Enter your exact address, landmark, or intersection"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mechly-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleLocationConfirm}
                      disabled={isLoading || (!userLocation.trim() && !locationData)}
                      className="px-6 py-2 bg-mechly-600 text-white rounded-lg hover:bg-mechly-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )}
                    Find Help
                  </button>
                </div>
                  <p className="text-xs text-gray-500">
                    💡 Tip: Be as specific as possible (e.g., "123 Main St, near Starbucks" or "Highway 101, exit 45")
                  </p>
                </div>
                
                {/* Location Permission Status */}
                {locationPermission === 'denied' && (
                  <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 text-yellow-800">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Location access denied</span>
                    </div>
                    <p className="text-xs text-yellow-700 mt-1">
                      Please use the map to select your location or enter your address manually.
                    </p>
                  </div>
                )}
                
                {/* Interactive Map */}
                {showMap && (
                  <div className="mt-4">
                    <div className="mb-2">
                      <p className="text-sm text-gray-600">
                        {locationData 
                          ? 'Click anywhere on the map to update your location' 
                          : 'Click on the map to select your exact location'
                        }
                      </p>
                    </div>
                    <LocationMap
                      center={locationData?.coordinates || { lat: 40.7128, lng: -74.0060 }} // Default to NYC
                      zoom={locationData ? 16 : 12}
                      onLocationSelect={handleMapLocationSelect}
                      markers={mapMarkers}
                      height="300px"
                      className="rounded-lg border border-gray-200"
                    />
                  </div>
                )}
              </div>
            </div>
          )}



          {/* Chat Input */}
          {(currentStep === 'chat' || currentStep === 'booking') && (
            <div className="p-6 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={currentStep === 'booking' ? "Ask me anything while you wait..." : "Tell me what happened with your vehicle..."}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mechly-500 focus:border-transparent"
                  disabled={isTyping}
                />
                <button
                  onClick={handleGetMyLocation}
                  disabled={isGettingLocation}
                  className="px-3 py-3 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded-lg border border-gray-300"
                  title="Get my location"
                >
                  {isGettingLocation ? (
                    <Loader2 className="w-5 h-5 animate-spin text-gray-600" />
                  ) : (
                    <img 
                      src="/location_button.png" 
                      alt="Location" 
                      className="w-5 h-5"
                    />
                  )}
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="px-6 py-3 bg-mechly-600 text-white rounded-lg hover:bg-mechly-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Press Enter to send • AI-powered assistance
              </p>
              
              {/* Quick action buttons - only show in chat step */}
              {currentStep === 'chat' && (
                <>
                  <div className="mt-3 flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => {
                        setInputValue("I have a flat tire")
                        inputRef.current?.focus()
                      }}
                      className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                    >
                      🚗 Flat Tire
                    </button>
                    <button
                      onClick={() => {
                        setInputValue("My car won't start")
                        inputRef.current?.focus()
                      }}
                      className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                    >
                      🔋 Won't Start
                    </button>
                    <button
                      onClick={() => {
                        setInputValue("I'm out of gas")
                        inputRef.current?.focus()
                      }}
                      className="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full hover:bg-yellow-200 transition-colors"
                    >
                      ⛽ Out of Gas
                    </button>
                    <button
                      onClick={() => {
                        setInputValue("I need a tow")
                        inputRef.current?.focus()
                      }}
                      className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full hover:bg-red-200 transition-colors"
                    >
                      🚛 Need Tow
                    </button>
                  </div>
                </>
              )}
              
              {/* Booking step quick actions */}
              {currentStep === 'booking' && (
                <div className="mt-3 flex flex-wrap gap-2 justify-center">
                  <button
                    onClick={() => {
                      setInputValue("What's the status of my service?")
                      inputRef.current?.focus()
                    }}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                  >
                    📍 Service Status
                  </button>
                  <button
                    onClick={() => {
                      setInputValue("How long will it take?")
                      inputRef.current?.focus()
                    }}
                    className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                  >
                    ⏱️ ETA Update
                  </button>
                  <button
                    onClick={() => {
                      setInputValue("Can I contact the mechanic directly?")
                      inputRef.current?.focus()
                    }}
                    className="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full hover:bg-yellow-200 transition-colors"
                  >
                    📞 Contact Info
                  </button>
                  <button
                    onClick={() => {
                      setInputValue("I need help with something else")
                      inputRef.current?.focus()
                    }}
                    className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors"
                  >
                    🆘 More Help
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
} 