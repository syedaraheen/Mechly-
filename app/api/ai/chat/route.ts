import { NextRequest, NextResponse } from 'next/server'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { HumanMessage, SystemMessage, AIMessage } from '@langchain/core/messages'

// Initialize Gemini model
const model = new ChatGoogleGenerativeAI({
  model: 'gemini-2.5-flash',
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.7,
})

interface ChatRequest {
  message: string
  location?: {
    coordinates: { lat: number; lng: number }
    address: string
    accuracy: number
  }
  serviceType?: string
  context?: string
  sessionId?: string
}

// In-memory store for conversation histories
const conversationMemories = new Map<string, Array<{ role: 'human' | 'ai', content: string }>>()

// Function to get or create memory for a session
function getOrCreateMemory(sessionId: string): Array<{ role: 'human' | 'ai', content: string }> {
  if (!conversationMemories.has(sessionId)) {
    conversationMemories.set(sessionId, [])
  }
  return conversationMemories.get(sessionId)!
}

// Function to add message to memory
function addToMemory(sessionId: string, role: 'human' | 'ai', content: string) {
  const memory = getOrCreateMemory(sessionId)
  memory.push({ role, content })
  // Keep only last 10 messages to prevent memory from growing too large
  if (memory.length > 10) {
    memory.splice(0, memory.length - 10)
  }
}

interface MechanicShop {
  name: string
  address: string
  distance: string
  rating: number
  phone: string
  services: string[]
  eta: string
  price: string
}



export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json()
    const { message, location, serviceType, context, sessionId } = body
    
    // Generate a session ID if not provided
    const currentSessionId = sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Get conversation history for this session
    const conversationHistory = getOrCreateMemory(currentSessionId)
    
    // Add current user message to memory
    addToMemory(currentSessionId, 'human', message)

    // System prompt for the AI assistant
    let systemPrompt = `You are Mechly, a friendly and empathetic AI-powered roadside assistance companion. Your role is to:

1. Help users with vehicle problems by understanding their situation with empathy
2. When given location information, search the internet for real nearby mechanic shops and service providers
3. Provide helpful, reassuring responses that make users feel supported
4. Focus on safety and quick resolution while being conversational

When a user reports a vehicle problem and provides location data:
- Acknowledge their frustration and show empathy
- Analyze their problem and suggest appropriate services
- Search the internet for real mechanic shops in their specific location
- Provide actual business names, addresses, phone numbers, and ratings from your search
- Give them specific, actionable information about real businesses in their area
- Be reassuring, professional, and conversational

IMPORTANT SEARCH INSTRUCTIONS:
- Use your web search capabilities to find ONLY verified, real mechanic shops, auto repair centers, and roadside assistance services in the user's specific location
- Search for terms like "mechanic shops in [location]", "auto repair [location]", "roadside assistance [location]"
- ONLY provide information about businesses that you can verify actually exist through your search results
- Double-check business names and information before including them in your response
- If you're unsure about a business's existence or details, do not include it
- Focus on well-known, established businesses in the area
- Provide real business information including names, addresses, phone numbers, and ratings when available
- Include actual pricing information in Pakistani Rupees (PKR) when possible
- Give realistic ETAs based on the distance and location
- If you find multiple options, present them as a clear list with all relevant details
- Be conservative - it's better to provide fewer, verified results than to include incorrect information

IMPORTANT FORMATTING RULES:
- Do NOT use asterisks (*) for bold text or emphasis
- Do NOT use markdown formatting like **bold** or *italic*
- Use plain text only with simple line breaks
- Use bullet points with dashes (-) instead of asterisks
- Keep formatting simple and clean

Always prioritize user safety, be empathetic about their situation, and provide clear, actionable guidance with real business information in a friendly tone.`

    // Add booking context if this is a follow-up question
    if (context === 'booking_followup') {
      systemPrompt += `\n\nIMPORTANT: The user has already selected a service provider and is now asking follow-up questions. You should:
- Be helpful and supportive while they wait for service
- Answer questions about service status, ETA, contact information, etc.
- Provide reassurance and keep them informed
- Be ready to help with any additional needs or concerns
- Maintain a positive, helpful tone throughout their wait`
    }

    // Build conversation context with history
    const messages = [new SystemMessage(systemPrompt)]
    
    // Add conversation history
    conversationHistory.forEach(msg => {
      if (msg.role === 'human') {
        messages.push(new HumanMessage(msg.content))
      } else if (msg.role === 'ai') {
        messages.push(new AIMessage(msg.content))
      }
    })

    // Add current message with context
    const currentMessage = `User said: "${message}"${
      location
        ? `\n\nUser's current location: ${location.address} (GPS coordinates: ${location.coordinates.lat}, ${location.coordinates.lng}, accuracy: ${location.accuracy}m)`
        : ''
    }${
      serviceType ? `\n\nService needed: ${serviceType}` : ''
    }\n\nIMPORTANT: Please search the internet for real mechanic shops, auto repair centers, and roadside assistance services in the user's specific location. ONLY provide information about businesses that you can verify actually exist. Double-check business names and details before including them. Focus on well-known, established businesses. Provide actual business names, addresses, phone numbers, ratings, and pricing in PKR. Be conversational and reassuring while giving them verified, actionable information.`

    messages.push(new HumanMessage(currentMessage))

    // Get response from Gemini with conversation history
    const response = await model.invoke(messages)
    let aiResponse = response.content as string
    
    // Add AI response to memory
    addToMemory(currentSessionId, 'ai', aiResponse)
    
    // Clean up any asterisks or markdown formatting that might slip through
    aiResponse = aiResponse
      .replace(/\*\*(.*?)\*\*/g, '$1') // Remove **bold** formatting
      .replace(/\*(.*?)\*/g, '$1') // Remove *italic* formatting
      .replace(/\*([^*]+)\*/g, '$1') // Remove any remaining asterisks around text
      .replace(/\*+/g, '') // Remove any standalone asterisks

    // Let Gemini handle everything through web search - no mock data
    return NextResponse.json({
      message: aiResponse,
      sessionId: currentSessionId,
      location: location ? {
        address: location.address,
        coordinates: location.coordinates,
        accuracy: location.accuracy
      } : null,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Error in AI chat API:', error)
    return NextResponse.json(
      { error: 'Failed to process AI request' },
      { status: 500 }
    )
  }
}