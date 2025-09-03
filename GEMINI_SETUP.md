# 🚀 LangChain + Gemini Integration Setup

## Overview
Your Mechly chatbot now uses LangChain with Google's Gemini AI to provide intelligent roadside assistance. The system automatically detects user location via GPS and suggests nearby mechanic shops.

## 🔑 Setup Instructions

### 1. Get Your Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Add API Key to Environment
Add your Gemini API key to the `.env` file in the project root:

```bash
# Add this line to your .env file
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 3. Test the Integration
Run the test script to verify everything works:

```bash
node test-langchain.js
```

## 🛠️ How It Works

### Frontend (React/Next.js)
- **GPS Location Detection**: Automatically requests user location when they report a problem
- **Smart Chat Interface**: Sends user messages and location data to the LangChain API
- **Real-time Responses**: Displays AI-generated responses and mechanic shop suggestions

### Backend (LangChain + Gemini)
- **Intelligent Analysis**: Gemini AI analyzes user problems and location
- **Context-Aware Responses**: Provides personalized assistance based on location and problem type
- **Mechanic Shop Suggestions**: Generates nearby service provider recommendations

## 🔄 User Flow

1. **User reports problem** → "I have a flat tire"
2. **GPS location detected** → Coordinates and address captured
3. **LangChain processes** → Gemini AI analyzes problem + location
4. **Smart suggestions** → Nearby mechanic shops with ratings, distances, ETAs
5. **Service booking** → User selects provider and books service

## 📍 Location Features

- **Automatic GPS Detection**: Uses browser geolocation API
- **Reverse Geocoding**: Converts coordinates to readable addresses
- **High Accuracy**: Shows location accuracy in meters
- **Fallback Options**: Manual address entry if GPS fails
- **Privacy-Focused**: Location only used for finding nearby help

## 🤖 AI Capabilities

- **Problem Detection**: Identifies service types (flat tire, jump start, towing, etc.)
- **Location-Aware**: Considers user location for relevant suggestions
- **Contextual Responses**: Provides helpful, empathetic assistance
- **Safety-First**: Prioritizes user safety in all recommendations

## 🚨 Error Handling

- **API Failures**: Graceful fallback to manual assistance
- **Location Denied**: Alternative manual address entry
- **Network Issues**: Retry mechanisms and user notifications
- **Invalid Responses**: Fallback to basic service detection

## 🔧 Technical Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **AI**: LangChain + Google Gemini Pro
- **Location**: Browser Geolocation API + OpenStreetMap Nominatim
- **Backend**: Next.js API Routes

## 📝 Environment Variables

```bash
# Required
GEMINI_API_KEY=your_gemini_api_key_here

# Optional
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🧪 Testing

1. **Test LangChain Integration**:
   ```bash
   node test-langchain.js
   ```

2. **Test GPS Location**:
   - Open the chatbot
   - Report a vehicle problem
   - Allow location access when prompted

3. **Test Full Flow**:
   - Report problem → Location detected → AI response → Mechanic suggestions

## 🚀 Deployment

1. Add your Gemini API key to production environment variables
2. Ensure HTTPS is enabled for GPS location access
3. Test all functionality in production environment

## 📞 Support

If you encounter issues:
1. Check that your Gemini API key is valid and has quota
2. Verify GPS permissions are granted in browser
3. Check browser console for any error messages
4. Test the LangChain integration with the test script

---

**Ready to help users get back on the road with AI-powered assistance! 🚗💨**