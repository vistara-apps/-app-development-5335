import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Clock, CheckCircle, AlertCircle, Play, MoreVertical, Search } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import AppShell from '../components/AppShell'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import CreateProjectModal from '../components/CreateProjectModal'

export default function Dashboard() {
  const { state, actions } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = state.projects.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getProjectStatus = (project) => {
    if (project.videos.length === 0) return 'draft'
    const latestVideo = project.videos[0]
    return latestVideo.status
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'rendered': return <CheckCircle size={16} className="text-green-500" />
      case 'processing': return <Clock size={16} className="text-yellow-500" />
      case 'failed': return <AlertCircle size={16} className="text-red-500" />
      default: return <Clock size={16} className="text-gray-500" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'rendered': return 'Ready'
      case 'processing': return 'Processing'
      case 'failed': return 'Failed'
      default: return 'Draft'
    }
  }

  return (
    <AppShell variant="dashboard">
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">Dashboard</h1>
              <p className="text-dark-text-secondary mt-1">
                Manage your video projects and track performance
              </p>
            </div>
            <Button 
              variant="primary" 
              onClick={() => setShowCreateModal(true)}
              className="w-full sm:w-auto"
            >
              <Plus size={20} className="mr-2" />
              New Project
            </Button>
          </div>

          {/* Search */}
          <div className="max-w-md">
            <Input
              icon={Search}
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Total Projects</p>
                <p className="text-2xl font-bold text-dark-text">{state.projects.length}</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Play size={20} className="text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Videos Rendered</p>
                <p className="text-2xl font-bold text-dark-text">
                  {state.projects.reduce((acc, p) => acc + p.videos.length, 0)}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <CheckCircle size={20} className="text-green-500" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Processing</p>
                <p className="text-2xl font-bold text-dark-text">{state.renderQueue.length}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <Clock size={20} className="text-yellow-500" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Plan</p>
                <p className="text-2xl font-bold text-dark-text">{state.user.subscriptionTier}</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-accent rounded-full" />
              </div>
            </div>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Recent Projects</h2>
          
          {filteredProjects.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Play size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-dark-text mb-2">No projects found</h3>
              <p className="text-dark-text-secondary mb-4">
                {searchQuery ? 'Try adjusting your search terms' : 'Create your first video project to get started'}
              </p>
              {!searchQuery && (
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                  <Plus size={16} className="mr-2" />
                  Create Project
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const status = getProjectStatus(project)
                return (
                  <Card key={project.projectId} className="overflow-hidden">
                    <div className="aspect-video bg-dark-border/30 flex items-center justify-center">
                      <Play size={32} className="text-dark-text-secondary" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-dark-text truncate flex-1">
                          {project.title}
                        </h3>
                        <div className="flex items-center space-x-2 ml-2">
                          {getStatusIcon(status)}
                          <button className="text-dark-text-secondary hover:text-dark-text">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-sm text-dark-text-secondary mb-3 line-clamp-2">
                        {project.script}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-dark-text-secondary">
                            {getStatusText(status)}
                          </span>
                          <span className="text-xs text-dark-text-secondary">•</span>
                          <span className="text-xs text-dark-text-secondary">
                            {new Date(project.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <Link to={`/editor/${project.projectId}`}>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={(projectData) => {
            actions.createProject(projectData)
            setShowCreateModal(false)
          }}
        />
      )}
    </AppShell>
  )
}