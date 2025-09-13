import React, { useState } from 'react';
import { 
  Wand2, 
  Sparkles, 
  ArrowRight, 
  RefreshCw, 
  Save, 
  Download,
  Settings,
  Play
} from 'lucide-react';
import type { Page } from '../App';

interface StoryGeneratorProps {
  onNavigate: (page: Page) => void;
}

const StoryGenerator: React.FC<StoryGeneratorProps> = ({ onNavigate }) => {
  const [idea, setIdea] = useState('');
  const [genre, setGenre] = useState('');
  const [tone, setTone] = useState('');
  const [duration, setDuration] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState('');

  const genres = [
    'Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Documentary'
  ];

  const tones = [
    'Dark', 'Light-hearted', 'Mysterious', 'Inspirational', 'Dramatic', 'Comedic'
  ];

  const durations = [
    'Short Film (5-15 min)', 'Medium Film (15-45 min)', 'Feature Film (90+ min)', 'Series Episode'
  ];

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedStory(`FADE IN:

EXT. CYBERPUNK CITY - NIGHT

Rain cascades down the neon-lit streets of Neo-Tokyo 2087. Holographic advertisements flicker against towering skyscrapers, their light painting the wet asphalt in electric blues and pinks.

MAYA CHEN (28), a skilled data archeologist with cybernetic implants glowing softly around her temples, hurries through the crowded marketplace. Her augmented reality display shows fragments of corrupted data floating like digital butterflies.

MAYA
(to herself)
The memory core has to be here somewhere.

She stops at a vendor's stall where OLD MAN KAI (65) tinkers with obsolete tech. His weathered hands work with surprising dexterity despite their age.

OLD MAN KAI
Looking for something specific, young lady?

MAYA
Information. About the neural network crash of '85. I need to find the source code.

Kai's eyes narrow. He glances around nervously before leaning closer.

OLD MAN KAI
(whispered)
That's dangerous knowledge. Some memories are meant to stay buried.

MAYA
Not this one. Too many people suffered because of that crash. They deserve the truth.

She pulls out a small device that projects a holographic interface. Data streams cascade through the air between them.

MAYA (CONT'D)
I can pay. Name your price.

Kai studies the young woman's determined expression, then reaches beneath his counter and produces a crystalline memory core.

OLD MAN KAI
This contains what you seek. But be warned - once you open this door, there's no closing it.

Maya takes the core, its surface pulsing with inner light. As she inserts it into her interface, the world around them begins to shift and glitch, revealing glimpses of a hidden digital realm.

FADE TO BLACK.

TITLE CARD: "THE MEMORY KEEPER"

FADE IN:

INT. MAYA'S APARTMENT - NIGHT

A sparse, high-tech living space filled with screens and quantum computers. Maya connects the memory core to her main system. Code streams across multiple displays.

MAYA
(reading the data)
This can't be right...

The data reveals that the neural network crash wasn't an accident - it was sabotage by the very corporation that claimed to fix it.

Suddenly, her security system BLARES an alarm. Red warning lights flood the room.

COMPUTER VOICE (V.O.)
INTRUSION DETECTED. CORPORATE TRACKERS INCOMING.

Maya's eyes widen. She's been discovered.

MAYA
(grabbing her gear)
Time to go.

She pockets the memory core and heads for the window as shadows move in the hallway outside her door.

CUT TO:

EXT. MAYA'S APARTMENT BUILDING - CONTINUOUS

Maya rappels down the side of the building using magnetic grappling gear. Corporate security drones sweep the area with searchlights.

Her feet touch the alley floor just as the drones converge on her former location. She disappears into the maze of back streets, the weight of dangerous knowledge heavy in her pocket.

MAYA
(to herself)
Now the real work begins.

FADE OUT.

END OF SCENE 1`);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-purple-400 hover:text-purple-300 mb-4 flex items-center space-x-2 transition-colors duration-200"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-3xl font-bold text-white mb-2">AI Story Generator</h1>
          <p className="text-slate-400">
            Transform your ideas into compelling scripts with the power of AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Wand2 className="h-5 w-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Story Parameters</h2>
            </div>

            <div className="space-y-6">
              {/* Story Idea */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Story Idea
                </label>
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="Describe your story idea, characters, or premise..."
                  className="w-full h-32 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white resize-none"
                />
              </div>

              {/* Genre Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Genre
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {genres.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenre(g)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        genre === g
                          ? 'bg-purple-500 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Tone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {tones.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        tone === t
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Target Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
                >
                  <option value="">Select duration...</option>
                  {durations.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!idea.trim() || isGenerating}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 disabled:from-slate-600 disabled:to-slate-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    <span>Generating Story...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>Generate Story</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-orange-500/20 rounded-lg">
                  <Play className="h-5 w-5 text-orange-400" />
                </div>
                <h2 className="text-xl font-semibold text-white">Generated Script</h2>
              </div>
              
              {generatedStory && (
                <div className="flex items-center space-x-2">
                  <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200">
                    <Settings className="h-4 w-4 text-slate-400" />
                  </button>
                  <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200">
                    <Save className="h-4 w-4 text-slate-400" />
                  </button>
                  <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200">
                    <Download className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              {generatedStory ? (
                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                    <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-mono">
                      {generatedStory}
                    </pre>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-400">
                      Script generated • Ready for scene building
                    </div>
                    <button
                      onClick={() => onNavigate('scene-builder')}
                      className="bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                    >
                      <span>Create Scenes</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-96 border-2 border-dashed border-slate-700 rounded-lg">
                  <div className="text-center">
                    <Wand2 className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-500 text-lg mb-2">Your generated story will appear here</p>
                    <p className="text-slate-600 text-sm">Fill in your story parameters and click generate to begin</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryGenerator;