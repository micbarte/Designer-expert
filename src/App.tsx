/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Upload, Sparkles, Image as ImageIcon, Loader2, ArrowRight, CheckCircle2, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero } from './components/Hero';
import JoinUs from './components/JoinUs';

// Initialize Gemini
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const STYLES = [
  { id: 'modern', name: 'Modern Minimalist', description: 'Clean lines and neutral tones' },
  { id: 'scandinavian', name: 'Scandinavian', description: 'Light, airy, and functional' },
  { id: 'industrial', name: 'Industrial', description: 'Raw materials and urban vibes' },
  { id: 'bohemian', name: 'Bohemian', description: 'Eclectic, warm, and textured' },
  { id: 'futuristic', name: 'Futuristic', description: 'Sleek, high-tech, and neon accents' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'join'>('home');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateDesign = async () => {
    if (!selectedImage) return;

    setIsGenerating(true);
    setError(null);

    try {
      const base64Data = selectedImage.split(',')[1];
      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: 'image/png',
              },
            },
            {
              text: `Reimagine this room in a ${selectedStyle.name} style. Keep the basic structure and layout of the room the same, but update the furniture, lighting, colors, and decor to match the ${selectedStyle.name} aesthetic. The result should be a high-quality, professional interior design photograph.`,
            },
          ],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        throw new Error("The AI didn't return an image. Please try again.");
      }
    } catch (err) {
      console.error("Generation error:", err);
      setError("Failed to generate design. Please try again with a different image or style.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 apple-blur border-b border-[#d2d2d7]/30">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 font-semibold text-lg tracking-tight hover:opacity-80 transition-opacity"
          >
            <Sparkles className="w-5 h-5 text-[#8b5cf6]" />
            <span>Lumina</span>
          </button>
          <div className="flex items-center gap-4 md:gap-8 text-xs md:text-sm font-medium text-[#1d1d1f]/80">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`hover:text-[#8b5cf6] transition-colors ${currentPage === 'home' ? 'text-[#8b5cf6]' : ''}`}
            >
              Home
            </button>
            <a href="#generate" onClick={() => setCurrentPage('home')} className="hover:text-[#8b5cf6] transition-colors">Design</a>
            <button 
              onClick={() => setCurrentPage('join')}
              className={`hover:text-[#8b5cf6] transition-colors ${currentPage === 'join' ? 'text-[#8b5cf6]' : ''}`}
            >
              Join Us
            </button>
          </div>
          <button className="hidden sm:block text-sm font-medium px-4 py-1.5 rounded-full bg-[#1d1d1f] text-white hover:bg-[#1d1d1f]/90 transition-all">
            Sign In
          </button>
        </div>
      </nav>

      {currentPage === 'home' ? (
        <>
          <Hero onJoinClick={() => setCurrentPage('join')} />

          <main className="pb-20 px-6">
            {/* Hero Section - REMOVED and replaced by Hero component */}
            
            {/* Upload & Preview Area */}
            <section id="generate" className="max-w-6xl mx-auto pt-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Column: Controls */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="apple-card p-6">
                    <h3 className="text-lg font-semibold mb-4">1. Upload Photo</h3>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                        selectedImage ? 'border-[#8b5cf6] bg-[#8b5cf6]/5' : 'border-[#d2d2d7] hover:border-[#86868b]'
                      }`}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        accept="image/*" 
                        className="hidden" 
                      />
                      {selectedImage ? (
                        <div className="space-y-2">
                          <CheckCircle2 className="w-10 h-10 text-[#8b5cf6] mx-auto" />
                          <p className="text-sm font-medium text-[#8b5cf6]">Image selected</p>
                          <button className="text-xs text-[#86868b] underline">Change photo</button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="w-10 h-10 text-[#86868b] mx-auto" />
                          <p className="text-sm font-medium">Click to upload or drag and drop</p>
                          <p className="text-xs text-[#86868b]">PNG, JPG up to 10MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="apple-card p-6">
                    <h3 className="text-lg font-semibold mb-4">2. Choose Style</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {STYLES.map((style) => (
                        <button
                          key={style.id}
                          onClick={() => setSelectedStyle(style)}
                          className={`text-left p-4 rounded-xl border transition-all ${
                            selectedStyle.id === style.id 
                              ? 'border-[#8b5cf6] bg-[#8b5cf6]/5 ring-1 ring-[#8b5cf6]' 
                              : 'border-[#d2d2d7] hover:border-[#86868b]'
                          }`}
                        >
                          <p className="font-medium">{style.name}</p>
                          <p className="text-xs text-[#86868b]">{style.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={generateDesign}
                    disabled={!selectedImage || isGenerating}
                    className="w-full apple-button flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Design
                      </>
                    )}
                  </button>

                  {error && (
                    <p className="text-sm text-red-500 text-center">{error}</p>
                  )}
                </div>

                {/* Right Column: Preview */}
                <div className="lg:col-span-8">
                  <div className="apple-card h-full min-h-[500px] flex flex-col">
                    <div className="p-4 border-b border-[#d2d2d7]/30 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#86868b]">Design Preview</span>
                      {generatedImage && (
                        <button 
                          onClick={() => setGeneratedImage(null)}
                          className="text-sm text-[#8b5cf6] flex items-center gap-1 hover:underline"
                        >
                          <RefreshCcw className="w-4 h-4" />
                          Start Over
                        </button>
                      )}
                    </div>
                    
                    <div className="flex-1 relative bg-[#f5f5f7] flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="wait">
                        {!selectedImage && !generatedImage && (
                          <motion.div 
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center p-12"
                          >
                            <ImageIcon className="w-16 h-16 text-[#d2d2d7] mx-auto mb-4" />
                            <p className="text-[#86868b]">Upload a photo to see the magic happen</p>
                          </motion.div>
                        )}

                        {selectedImage && !generatedImage && !isGenerating && (
                          <motion.div 
                            key="original"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-full h-full p-8"
                          >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                              <img 
                                src={selectedImage} 
                                alt="Original" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                                Original Space
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {isGenerating && (
                          <motion.div 
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center"
                          >
                            <div className="relative mb-6">
                              <div className="w-24 h-24 border-4 border-[#8b5cf6]/20 border-t-[#8b5cf6] rounded-full animate-spin mx-auto"></div>
                              <Sparkles className="w-8 h-8 text-[#8b5cf6] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                            <h4 className="text-xl font-semibold mb-2">Reimagining your space...</h4>
                            <p className="text-[#86868b]">Applying {selectedStyle.name} aesthetic</p>
                          </motion.div>
                        )}

                        {generatedImage && (
                          <motion.div 
                            key="generated"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-full h-full p-8"
                          >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                              <img 
                                src={generatedImage} 
                                alt="Generated Design" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-4 left-4 bg-[#8b5cf6] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                {selectedStyle.name} Design
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section id="how-it-works" className="max-w-6xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#f5f5f7] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Intelligence</h3>
                <p className="text-[#86868b]">Powered by advanced neural networks that understand spatial geometry and lighting.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#f5f5f7] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ArrowRight className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Instant Results</h3>
                <p className="text-[#86868b]">Get professional-grade interior design concepts in seconds, not weeks.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#f5f5f7] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Realistic Textures</h3>
                <p className="text-[#86868b]">Experience high-fidelity materials and lighting that look like real photographs.</p>
              </div>
            </section>
          </main>
        </>
      ) : (
        <main className="pt-24 pb-20">
          <JoinUs />
        </main>
      )}

      <footer className="bg-[#f5f5f7] py-12 px-6 border-t border-[#d2d2d7]/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-semibold text-[#1d1d1f]/60">
            <Sparkles className="w-4 h-4" />
            <span>Lumina Interior AI</span>
          </div>
          <div className="flex gap-8 text-sm text-[#86868b]">
            <button onClick={() => setCurrentPage('join')} className="hover:underline">Join Us</button>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
          <p className="text-sm text-[#86868b]">© 2026 Lumina AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
