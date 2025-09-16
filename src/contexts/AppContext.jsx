import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'creator@example.com',
    subscriptionTier: 'Creator',
    createdAt: new Date().toISOString(),
  },
  projects: [
    {
      projectId: 'proj-1',
      userId: 'user-1',
      title: 'Marketing Video Demo',
      script: 'Welcome to our amazing product that will change your life...',
      templateId: 'template-1',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      videos: [
        {
          videoId: 'video-1',
          projectId: 'proj-1',
          outputUrl: '/api/videos/demo.mp4',
          status: 'rendered',
          duration: 120,
          interactiveElements: ['cta-1', 'quiz-1'],
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        }
      ]
    },
    {
      projectId: 'proj-2',
      userId: 'user-1',
      title: 'Product Launch Teaser',
      script: 'Get ready for something revolutionary...',
      templateId: 'template-2',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      videos: []
    }
  ],
  templates: [
    {
      templateId: 'template-1',
      name: 'Marketing Hero',
      description: 'Perfect for product launches and brand storytelling',
      previewUrl: '/templates/marketing-hero-preview.jpg',
      layoutConfig: { style: 'modern', transitions: 'smooth' }
    },
    {
      templateId: 'template-2',
      name: 'Educational Series',
      description: 'Ideal for tutorials and training content',
      previewUrl: '/templates/educational-preview.jpg',
      layoutConfig: { style: 'clean', transitions: 'minimal' }
    },
    {
      templateId: 'template-3',
      name: 'Social Media Story',
      description: 'Optimized for social platforms',
      previewUrl: '/templates/social-story-preview.jpg',
      layoutConfig: { style: 'vertical', transitions: 'dynamic' }
    }
  ],
  mediaAssets: [
    { assetId: 'asset-1', type: 'video', url: '/media/corporate-meeting.mp4', tags: ['business', 'meeting'] },
    { assetId: 'asset-2', type: 'audio', url: '/media/upbeat-music.mp3', tags: ['music', 'upbeat'] },
    { assetId: 'asset-3', type: 'image', url: '/media/technology-background.jpg', tags: ['tech', 'abstract'] },
    { assetId: 'asset-4', type: 'video', url: '/media/nature-timelapse.mp4', tags: ['nature', 'timelapse'] },
    { assetId: 'asset-5', type: 'audio', url: '/media/calm-ambient.mp3', tags: ['ambient', 'calm'] },
    { assetId: 'asset-6', type: 'image', url: '/media/team-collaboration.jpg', tags: ['team', 'work'] },
  ],
  currentProject: null,
  renderQueue: [],
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    case 'CREATE_PROJECT':
      const newProject = {
        projectId: `proj-${Date.now()}`,
        userId: state.user.userId,
        title: action.payload.title,
        script: action.payload.script,
        templateId: action.payload.templateId,
        createdAt: new Date().toISOString(),
        videos: []
      }
      return { 
        ...state, 
        projects: [newProject, ...state.projects],
        currentProject: newProject
      }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId ? { ...p, ...action.payload } : p
        ),
        currentProject: state.currentProject?.projectId === action.payload.projectId 
          ? { ...state.currentProject, ...action.payload } 
          : state.currentProject
      }
    case 'ADD_TO_RENDER_QUEUE':
      return {
        ...state,
        renderQueue: [...state.renderQueue, action.payload]
      }
    case 'REMOVE_FROM_RENDER_QUEUE':
      return {
        ...state,
        renderQueue: state.renderQueue.filter(item => item.projectId !== action.payload)
      }
    case 'ADD_VIDEO_TO_PROJECT':
      const updatedProjects = state.projects.map(p => 
        p.projectId === action.payload.projectId 
          ? { ...p, videos: [action.payload.video, ...p.videos] }
          : p
      )
      return {
        ...state,
        projects: updatedProjects,
        currentProject: state.currentProject?.projectId === action.payload.projectId
          ? { ...state.currentProject, videos: [action.payload.video, ...state.currentProject.videos] }
          : state.currentProject
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const actions = {
    setCurrentProject: (project) => dispatch({ type: 'SET_CURRENT_PROJECT', payload: project }),
    createProject: (projectData) => dispatch({ type: 'CREATE_PROJECT', payload: projectData }),
    updateProject: (projectData) => dispatch({ type: 'UPDATE_PROJECT', payload: projectData }),
    addToRenderQueue: (projectData) => dispatch({ type: 'ADD_TO_RENDER_QUEUE', payload: projectData }),
    removeFromRenderQueue: (projectId) => dispatch({ type: 'REMOVE_FROM_RENDER_QUEUE', payload: projectId }),
    addVideoToProject: (projectId, video) => dispatch({ type: 'ADD_VIDEO_TO_PROJECT', payload: { projectId, video } }),
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}