# Mudra - Advanced Speech-to-Sign Language Converter

![Mudra Logo](https://img.shields.io/badge/Mudra-Sign%20Language%20Converter-blue?style=for-the-badge&logo=accessibility)

**Mudra** is an advanced, AI-powered speech-to-sign language converter that transforms spoken words and text into comprehensive sign language representations using emojis and ASL fingerspelling. Built with modern web technologies, it provides an intuitive interface for learning and communicating in American Sign Language (ASL) and Indian Sign Language (ISL).

## 🌟 Features

### 🎤 **Multi-Input Speech Recognition**
- **Browser-based speech recognition** using Web Speech API
- **AI-enhanced speech recognition** with API integration (OpenAI, Google, Azure, Hugging Face)
- **Audio file upload** support (MP3, WAV, OGG, M4A)
- **Real-time text input** with instant conversion
- **Confidence scoring** for accuracy assessment

### 🤟 **Comprehensive Sign Language Output**
- **Dual output system**: Emoji signs + ASL fingerspelling
- **Smart word detection**: Automatically separates meaningful words from names/numbers
- **Interactive playback controls**: Play, pause, speed control, navigation
- **Progress tracking**: Visual progress bars and completion indicators
- **Sequential animation**: Smooth transitions between signs

### ✋ **ASL Fingerspelling System**
- **Complete ASL alphabet** with accurate hand sign representations
- **Number signs** (0-10) with proper hand positions
- **Detailed descriptions** of each hand shape and position
- **Educational tooltips** for learning proper technique
- **Multi-word fingerspelling** with word-by-word navigation

### 🌍 **Multi-Language Support**
- **American Sign Language (ASL)** - Primary focus
- **Indian Sign Language (ISL)** - Cultural adaptations and terminology
- **Language toggle** for easy switching between sign systems
- **Cultural context** with region-specific signs and expressions

### 🧠 **Intelligent Text-to-Gloss Conversion**
- **Advanced grammar processing** with 100+ conversion rules
- **Context-aware transformations** for natural sign language flow
- **Priority-based rule system** for accurate conversions
- **AI-enhanced processing** when API keys are configured
- **Fallback mechanisms** for reliable operation

### 📚 **Educational Resources**
- **Interactive ASL reference guide** with searchable alphabet and numbers
- **Hand shape descriptions** with detailed positioning instructions
- **Quick example phrases** for practice and learning
- **Visual learning aids** with emoji representations and real hand signs

### ⚙️ **Advanced Configuration**
- **API key management** for enhanced accuracy
- **Multiple AI provider support** (OpenAI, Google, Azure, Hugging Face)
- **Secure local storage** for API keys
- **Speed controls** (0.5x to 2x playback speed)
- **Responsive design** for all device types

## 🚀 Live Demo

**[Try Mudra Live](https://mudra-speech-to-sign-89ms.bolt.host)**

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom gradients
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Speech Recognition**: Web Speech API + AI APIs
- **Audio Processing**: MediaRecorder API
- **State Management**: React Hooks

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mudra-sign-language.git
   cd mudra-sign-language
