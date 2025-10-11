import React, { useState } from 'react';
import { Hand, Zap, Volume2, BookOpen } from 'lucide-react';
import SpeechRecognitionComponent from './components/SpeechRecognition';
import EnhancedSpeechRecognition from './components/EnhancedSpeechRecognition';
import EmojiDisplay from './components/EmojiDisplay';
import FileUpload from './components/FileUpload';
import TextInput from './components/TextInput';
import LanguageToggle from './components/LanguageToggle';
import ApiConfig from './components/ApiConfig';
import FingerspellingDisplay from './components/FingerspellingDisplay';
import ASLReference from './components/ASLReference';
import FingerspellingInterface from './components/FingerspellingInterface';
import { TextToGlossConverter } from './components/TextToGloss';
import { EmojiMapper } from './components/EmojiMapper';
import { ApiService } from './services/ApiService';

function App() {
  const [emojis, setEmojis] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [language, setLanguage] = useState<'ASL' | 'ISL'>('ASL');
  const [currentText, setCurrentText] = useState('');
  const [currentGloss, setCurrentGloss] = useState('');
  const [apiService] = useState(new ApiService());
  const [useApi, setUseApi] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [fingerspelledWords, setFingerspelledWords] = useState<string[]>([]);
  const [currentFingerspellingWord, setCurrentFingerspellingWord] = useState('');
  const [showFingerspelling, setShowFingerspelling] = useState(false);
  const [fingerspellingWords, setFingerspellingWords] = useState<string[]>([]);
  const [showFingerspellingInterface, setShowFingerspellingInterface] = useState(false);

  const glossConverter = new TextToGlossConverter();
  const emojiMapper = new EmojiMapper();

  const processText = async (text: string) => {
    setCurrentText(text);
    
    let gloss: string;
    
    // Try API-based gloss conversion if available
    if (useApi) {
      try {
        const response = await apiService.textToGloss(text);
        if (response.success && response.data) {
          gloss = response.data.gloss;
        } else {
          // Fallback to local conversion
          gloss = glossConverter.convertToGloss(text);
        }
      } catch (error) {
        // Fallback to local conversion
        gloss = glossConverter.convertToGloss(text);
      }
    } else {
      gloss = glossConverter.convertToGloss(text);
    }
    
    setCurrentGloss(gloss);
    
    // Use enhanced mapping with fingerspelling detection
    const { emojis: mappedEmojis, fingerspelledWords: spelledWords, regularWords, fingerspellingWords: detectedFingerspellingWords } = emojiMapper.mapGlossToEmojisWithFingerspelling(gloss, language);
    setEmojis(mappedEmojis);
    setFingerspelledWords(spelledWords);
    setFingerspellingWords(detectedFingerspellingWords);
    
    // Show fingerspelling interface if there are words to fingerspell
    if (detectedFingerspellingWords.length > 0) {
      setShowFingerspellingInterface(true);
    } else {
      setShowFingerspellingInterface(false);
    }
    
    // If there are words to fingerspell, show the first one
    if (spelledWords.length > 0) {
      setCurrentFingerspellingWord(spelledWords[0]);
      setShowFingerspelling(true);
    } else {
      setShowFingerspelling(false);
    }
    
    setCurrentIndex(0);
    setIsPlaying(false);
  };

  const handleTranscript = (transcript: string) => {
    processText(transcript);
  };

  const handleTextSubmit = (text: string) => {
    processText(text);
  };

  const handleFileSelect = (file: File) => {
    // For demo purposes, we'll show a placeholder message
    // In a real implementation, this would use audio processing
    const fileName = file.name;
    processText(`Audio file "${fileName}" uploaded - This is a demo conversion.`);
  };

  const handleApiKeyChange = (apiKey: string, provider: string) => {
    apiService.setApiKey(apiKey, provider);
    setUseApi(!!apiKey);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Hand className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">Mudra</h1>
            <Zap className="h-8 w-8 text-yellow-500" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Advanced Speech-to-Sign Language Converter with AI-powered speech recognition,
            intelligent text-to-gloss conversion, and comprehensive emoji mapping.
          </p>
        </div>

        {/* Controls Row */}
        <div className="mb-6 flex justify-center items-center space-x-4 flex-wrap gap-2">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <ApiConfig onApiKeyChange={handleApiKeyChange} />
          <button
            onClick={() => setShowReference(!showReference)}
            className={`p-3 rounded-lg transition-colors ${
              showReference 
                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title="ASL Reference Guide"
          >
            <BookOpen className="h-5 w-5" />
          </button>
        </div>

        {/* ASL Reference Panel */}
        {showReference && (
          <div className="mb-8">
            <ASLReference />
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Volume2 className="h-5 w-5 mr-2" />
                Speech Input
              </h2>
              {useApi ? (
                <EnhancedSpeechRecognition
                  onTranscript={handleTranscript}
                  isListening={isListening}
                  setIsListening={setIsListening}
                  apiService={apiService}
                  useApi={useApi}
                />
              ) : (
                <SpeechRecognitionComponent
                  onTranscript={handleTranscript}
                  isListening={isListening}
                  setIsListening={setIsListening}
                />
              )}
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Audio Upload
              </h2>
              <FileUpload onFileSelect={handleFileSelect} />
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Text Input
              </h2>
              <TextInput onTextSubmit={handleTextSubmit} />
            </div>

            {/* Processing Information */}
            {(currentText || currentGloss) && (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Processing Pipeline
                </h3>
                <div className="space-y-3 text-sm">
                  {currentText && (
                    <div>
                      <span className="font-medium text-gray-700">Original Text:</span>
                      <p className="text-gray-600 bg-gray-50 p-2 rounded mt-1">
                        {currentText}
                      </p>
                    </div>
                  )}
                  {currentGloss && (
                    <div>
                      <span className="font-medium text-gray-700">Sign Gloss ({language}):</span>
                      <p className="text-gray-600 bg-blue-50 p-2 rounded mt-1">
                        {currentGloss}
                      </p>
                      {useApi && (
                        <span className="text-xs text-green-600">✨ AI Enhanced</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Output Section */}
          <div>
            {/* Fingerspelling Interface */}
            {showFingerspellingInterface && fingerspellingWords.length > 0 && (
              <div className="mb-6">
                <FingerspellingInterface
                  words={fingerspellingWords}
                  isActive={showFingerspellingInterface}
                  language={language}
                />
              </div>
            )}

            {/* Fingerspelling Display */}
            {showFingerspelling && currentFingerspellingWord && (
              <div className="mb-6">
                <FingerspellingDisplay
                  word={currentFingerspellingWord}
                  isActive={showFingerspelling}
                  onComplete={() => {
                    // Move to next fingerspelled word if available
                    const currentIndex = fingerspelledWords.indexOf(currentFingerspellingWord);
                    if (currentIndex < fingerspelledWords.length - 1) {
                      setCurrentFingerspellingWord(fingerspelledWords[currentIndex + 1]);
                    } else {
                      setShowFingerspelling(false);
                    }
                  }}
                />
              </div>
            )}

            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Sign Language Output
              </h2>
              <EmojiDisplay
                emojis={emojis}
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
                currentIndex={currentIndex}
                setCurrentIndex={setCurrentIndex}
                playbackSpeed={playbackSpeed}
                setPlaybackSpeed={setPlaybackSpeed}
              />
            </div>

            {/* Quick Examples */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Try These Examples
              </h3>
              <div className="space-y-2">
                {[
                  'Hello, how are you?',
                  'My name is John',
                  'Thank you very much',
                  'Nice to meet you',
                  'What is your name?',
                  'Good morning',
                  'I am happy to see you',
                  'Please help me'
                ].map((example, index) => (
                  <button
                    key={index}
                    onClick={() => processText(example)}
                    className="block w-full text-left p-3 text-sm bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Mudra combines emoji signs with ASL fingerspelling for complete communication.
            Toggle the reference guide to learn hand signs, or configure API keys for enhanced accuracy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;