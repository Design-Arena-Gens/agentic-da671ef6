'use client'

import { useState } from 'react'
import { Sparkles, Zap, Target, TrendingUp } from 'lucide-react'

interface VideoGeneratorProps {
  onGenerate: () => void
  isGenerating: boolean
}

const niches = [
  { id: 'startup', name: 'Business Startup', icon: TrendingUp },
  { id: 'creator', name: 'Creator Tools', icon: Sparkles },
  { id: 'smart-work', name: 'Smart Work Ideas', icon: Zap },
  { id: 'productivity', name: 'Productivity Hacks', icon: Target },
]

export default function VideoGenerator({ onGenerate, isGenerating }: VideoGeneratorProps) {
  const [selectedNiche, setSelectedNiche] = useState('startup')

  return (
    <div className="gradient-border">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          Generate Video
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Select Niche
            </label>
            <div className="grid grid-cols-2 gap-3">
              {niches.map((niche) => {
                const Icon = niche.icon
                return (
                  <button
                    key={niche.id}
                    onClick={() => setSelectedNiche(niche.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedNiche === niche.id
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-2 mx-auto text-purple-400" />
                    <p className="text-sm font-medium">{niche.name}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="bg-gray-800/50 rounded-lg p-4 space-y-2">
            <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wide">
              Auto-Configuration
            </h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>✓ 2-second curiosity hook</li>
              <li>✓ 3 clear points (7s each)</li>
              <li>✓ Synchronized subtitles</li>
              <li>✓ Matching visuals</li>
              <li>✓ Soft CTA ending</li>
              <li>✓ Fast pacing, no distractions</li>
            </ul>
          </div>

          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
              isGenerating
                ? 'bg-gray-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transform hover:scale-105'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⚡</span>
                Generating...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Video Autonomously
              </span>
            )}
          </button>

          <p className="text-xs text-center text-gray-500">
            AI agent will make all decisions automatically
          </p>
        </div>
      </div>
    </div>
  )
}
