'use client';

import { useState } from 'react';

interface Scene {
  sceneNumber: number;
  prompt: string;
}

export default function Home() {
  const [script, setScript] = useState('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('9:16');

  const generatePrompts = async () => {
    if (!script.trim()) {
      alert('Please enter a script');
      return;
    }

    setIsLoading(true);
    setScenes([]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ script, aspectRatio }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate prompts');
      }

      const data = await response.json();
      setScenes(data.scenes);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate video prompts. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const copyAllPrompts = () => {
    const allPrompts = scenes
      .map((scene) => `Scene ${scene.sceneNumber}:\nVideo Prompt: "${scene.prompt}"\n`)
      .join('\n');
    navigator.clipboard.writeText(allPrompts);
    alert('All prompts copied to clipboard!');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            AI Video Creation Agent
          </h1>
          <p className="text-gray-300 text-lg">
            Generate cinematic video prompts for Google Veo 3 & Kling AI
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
          <div className="mb-6">
            <label className="block text-white text-sm font-semibold mb-2">
              Aspect Ratio
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setAspectRatio('9:16')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  aspectRatio === '9:16'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/20 text-gray-300 hover:bg-white/30'
                }`}
              >
                9:16 (Vertical)
              </button>
              <button
                onClick={() => setAspectRatio('16:9')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  aspectRatio === '16:9'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/20 text-gray-300 hover:bg-white/30'
                }`}
              >
                16:9 (Horizontal)
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-white text-sm font-semibold mb-2">
              Enter Your Script
            </label>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Paste your video script here... The AI will break it into visual scenes and generate detailed prompts for each."
              className="w-full h-64 px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={generatePrompts}
            disabled={isLoading || !script.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isLoading ? 'Generating Video Prompts...' : 'Generate Video Prompts'}
          </button>
        </div>

        {scenes.length > 0 && (
          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Generated Video Prompts</h2>
              <button
                onClick={copyAllPrompts}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Copy All
              </button>
            </div>

            <div className="space-y-6">
              {scenes.map((scene) => (
                <div
                  key={scene.sceneNumber}
                  className="bg-white/5 border border-white/20 rounded-xl p-5 hover:bg-white/10 transition-all"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-purple-300">
                      Scene {scene.sceneNumber}
                    </h3>
                    <button
                      onClick={() => copyToClipboard(scene.prompt)}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-1 px-3 rounded-lg transition-all"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="text-gray-200 leading-relaxed">
                    <span className="text-gray-400 font-semibold">Video Prompt: </span>
                    "{scene.prompt}"
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-yellow-600/20 border border-yellow-500/30 rounded-xl">
              <p className="text-yellow-200 text-sm">
                <strong>Note:</strong> Copy each prompt and paste directly into Google Veo 3 or Kling AI to generate your video scenes.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
