import { useState } from 'react'
import { Layers, Music, Type, MousePointer } from 'lucide-react'

export default function Timeline({ duration, currentTime, onTimeChange, project }) {
  const [zoom, setZoom] = useState(1)

  const timelineWidth = 800 * zoom
  const timeMarkers = []
  const step = Math.max(1, Math.floor(10 / zoom))
  
  for (let i = 0; i <= duration; i += step) {
    timeMarkers.push(i)
  }

  const tracks = [
    { id: 'video', name: 'Video', icon: Layers, color: 'bg-blue-500' },
    { id: 'audio', name: 'Audio', icon: Music, color: 'bg-green-500' },
    { id: 'text', name: 'Text', icon: Type, color: 'bg-purple-500' },
    { id: 'interactive', name: 'Interactive', icon: MousePointer, color: 'bg-accent' },
  ]

  const handleTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const newTime = (x / timelineWidth) * duration
    onTimeChange(Math.max(0, Math.min(duration, newTime)))
  }

  return (
    <div className="h-48 border-t border-dark-border">
      {/* Timeline Header */}
      <div className="flex items-center justify-between p-3 border-b border-dark-border">
        <h3 className="font-medium text-dark-text">Timeline</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
            className="px-2 py-1 text-xs bg-dark-border rounded hover:bg-dark-text-secondary text-dark-text"
          >
            −
          </button>
          <span className="text-xs text-dark-text-secondary min-w-[40px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(Math.min(3, zoom + 0.25))}
            className="px-2 py-1 text-xs bg-dark-border rounded hover:bg-dark-text-secondary text-dark-text"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex h-full">
        {/* Track Labels */}
        <div className="w-24 border-r border-dark-border bg-dark-border/20">
          {tracks.map((track) => (
            <div key={track.id} className="h-8 flex items-center px-3 border-b border-dark-border/50">
              <track.icon size={14} className="text-dark-text-secondary mr-2" />
              <span className="text-xs text-dark-text-secondary">{track.name}</span>
            </div>
          ))}
        </div>

        {/* Timeline Content */}
        <div className="flex-1 overflow-x-auto">
          <div style={{ width: timelineWidth }} className="relative">
            {/* Time Ruler */}
            <div className="h-8 border-b border-dark-border bg-dark-surface relative">
              {timeMarkers.map((time) => (
                <div
                  key={time}
                  className="absolute top-0 h-full border-l border-dark-border/50"
                  style={{ left: `${(time / duration) * 100}%` }}
                >
                  <span className="text-xs text-dark-text-secondary ml-1 mt-1 inline-block">
                    {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
                  </span>
                </div>
              ))}
              
              {/* Playhead */}
              <div
                className="absolute top-0 h-full w-0.5 bg-accent z-10"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              >
                <div className="w-3 h-3 bg-accent rounded-full absolute -top-1 -left-1" />
              </div>
            </div>

            {/* Tracks */}
            <div 
              className="cursor-pointer"
              onClick={handleTimelineClick}
            >
              {tracks.map((track, index) => (
                <div key={track.id} className="h-8 border-b border-dark-border/50 relative">
                  {track.id === 'video' && (
                    <div 
                      className={`absolute top-1 bottom-1 ${track.color}/80 rounded`}
                      style={{ left: '5%', width: '40%' }}
                    >
                      <span className="text-xs text-white ml-2 leading-6">Main Scene</span>
                    </div>
                  )}
                  {track.id === 'audio' && (
                    <div 
                      className={`absolute top-1 bottom-1 ${track.color}/80 rounded`}
                      style={{ left: '0%', width: '60%' }}
                    >
                      <span className="text-xs text-white ml-2 leading-6">Background Music</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}