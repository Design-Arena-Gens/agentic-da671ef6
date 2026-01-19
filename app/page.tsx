'use client'

import { useState } from 'react'
import VideoGenerator from '@/components/VideoGenerator'
import VideoPreview from '@/components/VideoPreview'
import { Play, Sparkles } from 'lucide-react'

export default function Home() {
  const [generatedVideo, setGeneratedVideo] = useState<any>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Simulate video generation
    await new Promise(resolve => setTimeout(resolve, 2000))

    const video = {
      hook: "Startup karna hai? 3 tools jo aapko chahiye!",
      points: [
        {
          text: "Pehla - Notion for planning aur task management",
          visual: "planning",
          duration: 7
        },
        {
          text: "Doosra - Canva for quick professional designs",
          visual: "design",
          duration: 7
        },
        {
          text: "Teesra - Buffer for social media scheduling",
          visual: "social",
          duration: 7
        }
      ],
      cta: "Follow for more startup tools",
      totalDuration: 23,
      niche: "Business Startup Tools"
    }

    setGeneratedVideo(video)
    setIsGenerating(false)
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Video Creator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Autonomous content generation for YouTube Shorts, Instagram Reels & Facebook Reels
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-purple-500/20 rounded-full">Hinglish</span>
            <span className="px-3 py-1 bg-pink-500/20 rounded-full">9:16 Vertical</span>
            <span className="px-3 py-1 bg-blue-500/20 rounded-full">20-25s</span>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6 animate-slide-up">
            <VideoGenerator
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />

            {generatedVideo && (
              <div className="gradient-border animate-fade-in">
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Play className="w-5 h-5 text-purple-400" />
                    Script Breakdown
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Hook (2s)</p>
                      <p className="text-purple-300 font-semibold">{generatedVideo.hook}</p>
                    </div>

                    {generatedVideo.points.map((point: any, idx: number) => (
                      <div key={idx}>
                        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                          Point {idx + 1} ({point.duration}s)
                        </p>
                        <p className="text-gray-200">{point.text}</p>
                        <p className="text-xs text-gray-600 mt-1">Visual: {point.visual}</p>
                      </div>
                    ))}

                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">CTA (2s)</p>
                      <p className="text-pink-300 font-semibold">{generatedVideo.cta}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-700">
                      <p className="text-sm text-gray-400">
                        Total Duration: <span className="text-white font-bold">{generatedVideo.totalDuration}s</span>
                      </p>
                      <p className="text-sm text-gray-400">
                        Niche: <span className="text-white font-bold">{generatedVideo.niche}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <VideoPreview video={generatedVideo} />
          </div>
        </div>

        <footer className="mt-16 text-center text-gray-600 text-sm">
          <p>Autonomous AI Agent • No human intervention required • Export-ready videos</p>
        </footer>
      </div>
    </main>
  )
}
