# <img src="public/Mechly_logo.png" alt="Mechly Logo" width="60" height="48" style="filter: brightness(0) saturate(100%) invert(20%) sepia(100%) saturate(2000%) hue-rotate(240deg) brightness(100%) contrast(100%);"> Mechly - Your Smart Roadside Companion

**Mechly** is an AI-powered roadside assistance platform that connects users with nearby mechanic shops and service providers through intelligent conversation and real-time location-based search.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Installation & Setup](#installation--setup)
6. [Configuration](#configuration)
7. [Usage Guide](#usage-guide)
8. [API Documentation](#api-documentation)
9. [Screenshots & UI](#screenshots--ui)
10. [Development](#development)
11. [Deployment](#deployment)
12. [Contributing](#contributing)
13. [License](#license)

## 🎯 Overview

Mechly is a comprehensive roadside assistance solution that combines:
- **AI-Powered Chatbot** with conversational memory
- **Real-time Location Detection** using GPS
- **Internet Search Integration** for finding actual mechanic shops
- **Interactive Maps** for location selection
- **Multi-language Support** with PKR pricing

### Key Benefits
- ⚡ **Instant Help**: Get assistance within minutes
- 🧠 **Smart AI**: Remembers conversation context
- **Accurate Location**: GPS + manual map selection
- 🔍 **Real Data**: Searches for actual businesses
- 💰 **Local Pricing**: PKR-based pricing for Pakistan

## ✨ Features

### 🤖 AI Assistant
- **Conversational Memory**: Remembers previous interactions
- **Context-Aware Responses**: Builds on conversation history
- **Real Business Search**: Finds actual mechanic shops
- **Multi-Service Support**: Handles various roadside issues

### 📍 Location Services
- **GPS Integration**: Automatic location detection
- **Interactive Maps**: Manual location selection
- **Address Validation**: Reverse geocoding
- **Accuracy Tracking**: Shows location precision

### 🛠️ Service Types
- **Flat Tire Repair**: Quick tire replacement/repair
- **Jump Start Service**: Battery jump-start assistance
- **Emergency Fuel**: Fuel delivery when empty
- **Towing Service**: Professional vehicle towing
- **Lockout Service**: Vehicle lockout assistance

### 💻 User Interface
- **Responsive Design**: Works on all devices
- **Modern UI**: Clean, professional interface
- **Real-time Updates**: Live chat experience
- **Accessibility**: User-friendly navigation

## 🛠️ Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Lucide React**: Modern icon library

### Backend
- **LangChain**: AI conversation management
- **Google Gemini AI**: Advanced language model
- **Google Maps API**: Location services
- **Next.js API Routes**: Serverless backend

### AI & Memory
- **Conversation Memory**: Session-based chat history
- **Buffer Memory**: Last 10 messages context
- **Web Search**: Real-time business lookup
- **Context Awareness**: Intelligent responses

## 📁 Project Structure

```
Langchain/
├── app/                          # Next.js App Router
│   ├── api/ai/chat/             # AI Chat API endpoint
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # React components
│   ├── AIAssistant.tsx          # Main chatbot component
│   └── LocationMap.tsx          # Interactive map component
├── public/                       # Static assets
│   ├── Mechly_logo.png          # Company logo
│   ├── Intro_page.png           # Landing page screenshot
│   ├── chatbot.png              # Chatbot interface
│   ├── services_we_provide.png  # Services section
│   ├── how_it_works.png         # Process explanation
│   ├── Why_Choose_Mechly.png    # Features section
│   ├── Chatbot_layout(1).png    # Chat interface 1
│   ├── Chatbot_layout(2).png    # Chat interface 2
│   ├── header_bar.png           # Navigation bar
│   ├── location_button.png      # Location icon
│   ├── help.gif                 # Animated help button
│   ├── Hero_section_video.mp4   # Background video
│   └── Mechly_Background.jpg    # Background image
├── backend/                      # Python backend (optional)
│   ├── main.py                  # FastAPI server
│   ├── requirements.txt         # Python dependencies
│   └── venv/                    # Virtual environment
├── docs/                         # Documentation
│   ├── GEMINI_SETUP.md          # AI setup guide
│   └── GOOGLE_MAPS_SETUP.md     # Maps setup guide
├── package.json                  # Node.js dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Cloud Console account
- Gemini AI API key

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Langchain
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```bash
# AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Google Maps Configuration
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### 4. Start Development Server
```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` to see the application.

## ⚙️ Configuration

### Google Gemini AI Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env.local` file as `GEMINI_API_KEY`

### Google Maps API Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Enable the following APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API
3. Create an API key and restrict it to your domain
4. Add it to your `.env.local` file as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`

### AI Memory Configuration
The system automatically manages conversation memory with:
- **Session-based storage**: Each conversation gets a unique ID
- **Buffer limit**: Stores last 10 messages per session
- **Automatic cleanup**: Prevents memory overflow

## 📖 Usage Guide

### For Users

#### 1. Getting Started
![Intro Page](public/Intro_page.png)
- Visit the Mechly website
- Click "Get Help Now" or the floating help button
- The AI assistant will open in a chat interface

#### 2. Reporting a Problem
![Chatbot Interface](public/chatbot.png)
- Describe your vehicle problem in natural language
- Examples: "I have a flat tire", "My car won't start", "I need a tow"
- The AI will understand and categorize your issue

#### 3. Location Services
- **Automatic**: Allow GPS access for instant location detection
- **Manual**: Use the interactive map to select your exact location
- **Address**: Type your address manually if needed

#### 4. Getting Help
![Services We Provide](public/services_we_provide.png)
The AI will search for real mechanic shops in your area and provide:
- Business names and addresses
- Phone numbers
- Ratings and reviews
- Pricing in PKR
- Estimated arrival times

### For Developers

#### API Endpoints

**POST /api/ai/chat**
```typescript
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
```

**Response:**
```typescript
interface ChatResponse {
  message: string
  sessionId: string
  location?: {
    address: string
    coordinates: { lat: number; lng: number }
    accuracy: number
  }
  timestamp: string
}
```

#### Component Usage

**AIAssistant Component:**
```tsx
import AIAssistant from './components/AIAssistant'

function App() {
  const [showChat, setShowChat] = useState(false)
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Get Help
      </button>
      {showChat && (
        <AIAssistant 
          isOpen={showChat} 
          onClose={() => setShowChat(false)} 
        />
      )}
    </div>
  )
}
```

## 📸 Screenshots & UI

### Landing Page
![Intro Page](public/Intro_page.png)
The main landing page features a hero section with video background and clear call-to-action buttons.

### Navigation
![Header Bar](public/header_bar.png)
Clean navigation with logo, menu items, and prominent "Get Help Now" button.

### Services Section
![Services We Provide](public/services_we_provide.png)
Comprehensive overview of all available roadside assistance services.

### How It Works
![How It Works](public/how_it_works.png)
Three-step process explanation for users to understand the service flow.

### Features Section
![Why Choose Mechly](public/Why_Choose_Mechly.png)
Key benefits and features that make Mechly stand out.

### Chatbot Interface
![Chatbot Layout 1](public/Chatbot_layout(1).png)
Main chat interface showing conversation with location detection.

![Chatbot Layout 2](public/Chatbot_layout(2).png)
Advanced chat interface with service provider recommendations.

## 🔧 Development

### Available Scripts
```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Code Structure
- **Components**: Reusable React components in `/components`
- **Pages**: Next.js pages in `/app`
- **API Routes**: Serverless functions in `/app/api`
- **Styles**: Tailwind CSS with custom configurations
- **Types**: TypeScript interfaces and types

### Adding New Features
1. Create components in `/components`
2. Add API routes in `/app/api`
3. Update types in component files
4. Test with development server
5. Update documentation

### Memory Management
The conversation memory system:
- Stores messages in a Map by session ID
- Limits to 10 messages per session
- Automatically cleans up old messages
- Preserves context across requests

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables for Production
```bash
GEMINI_API_KEY=your_production_gemini_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_production_maps_key
```

### Build Optimization
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Analysis**: Use `npm run build` to analyze bundle size

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Standards
- Use TypeScript for type safety
- Follow React best practices
- Write meaningful commit messages
- Update documentation for new features

### Testing
- Test all user flows
- Verify API responses
- Check responsive design
- Validate accessibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Common Issues
1. **API Key Errors**: Verify environment variables are set correctly
2. **Location Not Working**: Check browser permissions and HTTPS
3. **Memory Issues**: Restart development server to clear memory cache

### Getting Help
- Check the documentation in `/docs`
- Review the setup guides for Gemini and Google Maps
- Open an issue for bugs or feature requests

---

**Built with ❤️ using Next.js, LangChain, and Google Gemini AI**

*Mechly - Your Smart Roadside Companion*