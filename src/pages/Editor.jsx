import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize, 
  Download,
  Save,
  Settings,
  Layers,
  Type,
  Music,
  Image as ImageIcon,
  Video as VideoIcon,
  Mic,
  MousePointer,
  BarChart3
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import AppShell from '../components/AppShell'
import Button from '../components/Button'
import Card from '../components/Card'
import MediaLibrary from '../components/MediaLibrary'
import Timeline from '../components/Timeline'
import InteractiveElementsPanel from '../components/InteractiveElementsPanel'

export default function Editor() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const { state, actions } = useApp()
  const [activePanel, setActivePanel] = useState('media')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(120)
  const [renderProgress, setRenderProgress] = useState(null)

  const project = projectId 
    ? state.projects.find(p => p.projectId === projectId)
    : state.currentProject

  useEffect(() => {
    if (projectId && !project) {
      navigate('/dashboard')
    } else if (project) {
      actions.setCurrentProject(project)
    }
  }, [projectId, project, navigate, actions])

  const handleRender = async () => {
    if (!project) return

    setRenderProgress(0)
    actions.addToRenderQueue(project)

    // Simulate rendering progress
    const interval = setInterval(() => {
      setRenderProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          
          // Add completed video to project
          const newVideo = {
            videoId: `video-${Date.now()}`,
            projectId: project.projectId,
            outputUrl: `/api/videos/${project.projectId}-rendered.mp4`,
            status: 'rendered',
            duration: duration,
            interactiveElements: [],
            createdAt: new Date().toISOString(),
          }
          
          actions.addVideoToProject(project.projectId, newVideo)
          actions.removeFromRenderQueue(project.projectId)
          
          setTimeout(() => setRenderProgress(null), 2000)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 500)
  }

  const panels = [
    { id: 'media', name: 'Media', icon: ImageIcon },
    { id: 'text', name: 'Text', icon: Type },
    { id: 'audio', name: 'Audio', icon: Music },
    { id: 'interactive', name: 'Interactive', icon: MousePointer },
    { id: 'settings', name: 'Settings', icon: Settings },
  ]

  if (!project) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-dark-text mb-2">No Project Selected</h2>
            <p className="text-dark-text-secondary mb-4">Please select a project to start editing.</p>
            <Button onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </Button>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="h-full flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 border-b border-dark-border bg-dark-surface">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold text-dark-text">{project.title}</h1>
            <div className="flex items-center space-x-2 text-sm text-dark-text-secondary">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Auto-saved</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Save size={16} className="mr-2" />
              Save
            </Button>
            <Button 
              variant="primary" 
              size="sm"
              onClick={handleRender}
              disabled={renderProgress !== null}
            >
              {renderProgress !== null ? (
                <>Rendering... {Math.round(renderProgress)}%</>
              ) : (
                <>
                  <Download size={16} className="mr-2" />
                  Render Video
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Video Preview */}
            <div className="flex-1 flex items-center justify-center bg-black/20 p-6">
              <div className="w-full max-w-4xl aspect-video bg-black rounded-lg relative overflow-hidden">
                {/* Video Player Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <VideoIcon size={64} className="text-white/50 mx-auto mb-4" />
                    <p className="text-white/70 text-lg">Video Preview</p>
                    <p className="text-white/50 text-sm mt-1">{project.title}</p>
                  </div>
                </div>

                {/* Video Controls Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="text-white hover:bg-white/20"
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </Button>
                    
                    <div className="flex-1 h-1 bg-white/20 rounded-full">
                      <div 
                        className="h-full bg-white rounded-full transition-all duration-100"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                    
                    <span className="text-white/70 text-sm">
                      {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
                    </span>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                    >
                      <Volume2 size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                    >
                      <Maximize size={16} />
                    </Button>
                  </div>
                </div>

                {/* Render Progress Overlay */}
                {renderProgress !== null && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-32 h-2 bg-white/20 rounded-full mb-4">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-300"
                          style={{ width: `${renderProgress}%` }}
                        />
                      </div>
                      <p className="text-lg font-medium">Rendering Video...</p>
                      <p className="text-sm text-white/70">{Math.round(renderProgress)}% complete</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className="border-t border-dark-border bg-dark-surface">
              <Timeline 
                duration={duration}
                currentTime={currentTime}
                onTimeChange={setCurrentTime}
                project={project}
              />
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-80 border-l border-dark-border bg-dark-surface flex flex-col">
            {/* Panel Tabs */}
            <div className="border-b border-dark-border p-2">
              <div className="grid grid-cols-3 gap-1">
                {panels.map((panel) => (
                  <button
                    key={panel.id}
                    onClick={() => setActivePanel(panel.id)}
                    className={`flex flex-col items-center p-2 rounded-lg text-xs font-medium transition-colors duration-150 ${
                      activePanel === panel.id
                        ? 'bg-primary text-white'
                        : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-border/50'
                    }`}
                  >
                    <panel.icon size={16} className="mb-1" />
                    {panel.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-auto">
              {activePanel === 'media' && <MediaLibrary />}
              {activePanel === 'interactive' && <InteractiveElementsPanel />}
              {activePanel === 'text' && (
                <div className="p-4">
                  <h3 className="font-medium text-dark-text mb-4">Text Elements</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Type size={16} className="mr-2" />
                      Add Title
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Type size={16} className="mr-2" />
                      Add Subtitle
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Type size={16} className="mr-2" />
                      Add Caption
                    </Button>
                  </div>
                </div>
              )}
              {activePanel === 'audio' && (
                <div className="p-4">
                  <h3 className="font-medium text-dark-text mb-4">Audio Elements</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Mic size={16} className="mr-2" />
                      Generate Voiceover
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Music size={16} className="mr-2" />
                      Add Background Music
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Volume2 size={16} className="mr-2" />
                      Sound Effects
                    </Button>
                  </div>
                </div>
              )}
              {activePanel === 'settings' && (
                <div className="p-4">
                  <h3 className="font-medium text-dark-text mb-4">Project Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-text mb-2">
                        Video Quality
                      </label>
                      <select className="w-full rounded-lg border border-dark-border bg-dark-surface px-3 py-2 text-sm text-dark-text">
                        <option>1080p HD</option>
                        <option>720p</option>
                        <option>4K Ultra HD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-text mb-2">
                        Aspect Ratio
                      </label>
                      <select className="w-full rounded-lg border border-dark-border bg-dark-surface px-3 py-2 text-sm text-dark-text">
                        <option>16:9 (Landscape)</option>
                        <option>9:16 (Portrait)</option>
                        <option>1:1 (Square)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}