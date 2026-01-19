'use client'

import { useState, useEffect } from 'react'
import { Download, Share2, CheckCircle } from 'lucide-react'

interface VideoPreviewProps {
  video: any
}

export default function VideoPreview({ video }: VideoPreviewProps) {
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSubtitle, setCurrentSubtitle] = useState('')

  useEffect(() => {
    if (!video || !isPlaying) return

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= video.totalDuration) {
          setIsPlaying(false)
          return 0
        }
        return prev + 0.1
      })
    }, 100)

    return () => clearInterval(interval)
  }, [video, isPlaying])

  useEffect(() => {
    if (!video) return

    if (currentTime < 2) {
      setCurrentSubtitle(video.hook)
    } else if (currentTime < 9) {
      setCurrentSubtitle(video.points[0].text)
    } else if (currentTime < 16) {
      setCurrentSubtitle(video.points[1].text)
    } else if (currentTime < 23) {
      setCurrentSubtitle(video.points[2].text)
    } else {
      setCurrentSubtitle(video.cta)
    }
  }, [currentTime, video])

  const getVisualGradient = () => {
    if (!video) return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'

    if (currentTime < 2) return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    if (currentTime < 9) return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    if (currentTime < 16) return 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    if (currentTime < 23) return 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }

  const handleDownload = () => {
    alert('Video would be exported as MP4 (1080x1920, 9:16 ratio, 20-25s duration)')
  }

  const handleShare = () => {
    alert('Video ready to share on:\n• YouTube Shorts\n• Instagram Reels\n• Facebook Reels')
  }

  if (!video) {
    return (
      <div className="gradient-border">
        <div className="p-6 text-center">
          <div className="video-container rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Share2 className="w-10 h-10 text-purple-400" />
              </div>
              <p className="text-gray-400 text-lg">Generate a video to preview</p>
              <p className="text-gray-600 text-sm mt-2">9:16 vertical • 20-25s • Hinglish</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="gradient-border">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-400" />
          Video Preview
        </h2>

        <div
          className="video-container rounded-lg mb-4 relative cursor-pointer"
          style={{ background: getVisualGradient() }}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <div className="absolute top-8 left-0 right-0 text-center">
              <div className="inline-block bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold">
                {currentTime.toFixed(1)}s / {video.totalDuration}s
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {!isPlaying && (
                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all">
                  <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-1"></div>
                </div>
              )}
            </div>

            <div className="absolute bottom-24 left-0 right-0 px-6">
              <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4">
                <p className="subtitle-text text-white text-center text-xl">
                  {currentSubtitle}
                </p>
              </div>
            </div>

            <div className="absolute bottom-8 left-0 right-0 px-6">
              <div className="bg-gray-900/50 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-100"
                  style={{ width: `${(currentTime / video.totalDuration) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 rounded-lg font-semibold transition-all"
          >
            <Download className="w-5 h-5" />
            Export Video
          </button>
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all"
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>

        <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-sm text-green-400 font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Export-Ready Specifications
          </p>
          <ul className="text-xs text-gray-400 mt-2 space-y-1">
            <li>✓ Resolution: 1080x1920 (9:16)</li>
            <li>✓ Duration: {video.totalDuration}s</li>
            <li>✓ Subtitles: Synchronized & readable</li>
            <li>✓ Visuals: Context-matched</li>
            <li>✓ Pacing: Fast but clear</li>
            <li>✓ Format: MP4, H.264</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
