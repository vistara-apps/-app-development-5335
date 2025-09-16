import { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  MousePointer, 
  Clock, 
  Users,
  Calendar,
  Filter
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Analytics() {
  const { state } = useApp()
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [selectedProject, setSelectedProject] = useState('all')

  const periods = [
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' },
    { id: '90d', name: '90 Days' },
  ]

  const projectsWithVideos = state.projects.filter(p => p.videos.length > 0)

  // Mock analytics data
  const analyticsData = {
    totalViews: 12543,
    totalEngagement: 8.4,
    avgWatchTime: 85,
    conversionRate: 3.2,
    topPerformingVideo: projectsWithVideos[0]?.title || 'No videos yet',
    viewsChange: 23.5,
    engagementChange: 12.1,
    watchTimeChange: -2.3,
    conversionChange: 5.7,
  }

  const chartData = [
    { date: '2024-01-01', views: 850, engagement: 7.2 },
    { date: '2024-01-02', views: 920, engagement: 8.1 },
    { date: '2024-01-03', views: 1100, engagement: 9.3 },
    { date: '2024-01-04', views: 980, engagement: 8.7 },
    { date: '2024-01-05', views: 1250, engagement: 9.8 },
    { date: '2024-01-06', views: 1150, engagement: 8.9 },
    { date: '2024-01-07', views: 1340, engagement: 10.2 },
  ]

  const StatCard = ({ title, value, change, icon: Icon, suffix = '' }) => (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-dark-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-dark-text">
            {typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </p>
          {change !== undefined && (
            <div className={`flex items-center mt-1 text-sm ${
              change >= 0 ? 'text-green-500' : 'text-red-500'
            }`}>
              <TrendingUp size={14} className={`mr-1 ${change < 0 ? 'rotate-180' : ''}`} />
              {Math.abs(change)}% vs last period
            </div>
          )}
        </div>
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon size={20} className="text-primary" />
        </div>
      </div>
    </Card>
  )

  return (
    <AppShell>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">Analytics</h1>
              <p className="text-dark-text-secondary mt-1">
                Track your video performance and audience engagement
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <select 
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="rounded-lg border border-dark-border bg-dark-surface px-3 py-2 text-sm text-dark-text"
              >
                <option value="all">All Projects</option>
                {projectsWithVideos.map(project => (
                  <option key={project.projectId} value={project.projectId}>
                    {project.title}
                  </option>
                ))}
              </select>
              
              <div className="flex rounded-lg border border-dark-border bg-dark-surface">
                {periods.map((period) => (
                  <button
                    key={period.id}
                    onClick={() => setSelectedPeriod(period.id)}
                    className={`px-3 py-2 text-sm font-medium first:rounded-l-lg last:rounded-r-lg ${
                      selectedPeriod === period.id
                        ? 'bg-primary text-white'
                        : 'text-dark-text hover:bg-dark-border/50'
                    }`}
                  >
                    {period.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {projectsWithVideos.length === 0 ? (
          <Card className="p-12 text-center">
            <BarChart3 size={64} className="text-dark-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-dark-text mb-2">No Analytics Data Yet</h3>
            <p className="text-dark-text-secondary mb-4">
              Create and render your first video to start seeing analytics data.
            </p>
            <Button variant="primary" onClick={() => window.location.href = '/dashboard'}>
              Create Your First Video
            </Button>
          </Card>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Views"
                value={analyticsData.totalViews}
                change={analyticsData.viewsChange}
                icon={Eye}
              />
              <StatCard
                title="Engagement Rate"
                value={analyticsData.totalEngagement}
                change={analyticsData.engagementChange}
                icon={MousePointer}
                suffix="%"
              />
              <StatCard
                title="Avg. Watch Time"
                value={analyticsData.avgWatchTime}
                change={analyticsData.watchTimeChange}
                icon={Clock}
                suffix="%"
              />
              <StatCard
                title="Conversion Rate"
                value={analyticsData.conversionRate}
                change={analyticsData.conversionChange}
                icon={TrendingUp}
                suffix="%"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Views Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Views Over Time</h3>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {chartData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-primary/20 hover:bg-primary/40 transition-colors rounded-t"
                        style={{ 
                          height: `${(data.views / Math.max(...chartData.map(d => d.views))) * 200}px`,
                          minHeight: '4px'
                        }}
                      />
                      <span className="text-xs text-dark-text-secondary mt-2">
                        {new Date(data.date).getDate()}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Engagement Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Engagement Rate</h3>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {chartData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-accent/20 hover:bg-accent/40 transition-colors rounded-t"
                        style={{ 
                          height: `${(data.engagement / Math.max(...chartData.map(d => d.engagement))) * 200}px`,
                          minHeight: '4px'
                        }}
                      />
                      <span className="text-xs text-dark-text-secondary mt-2">
                        {new Date(data.date).getDate()}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Top Performing Videos */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-4">Top Performing Videos</h3>
              <div className="space-y-4">
                {projectsWithVideos.slice(0, 5).map((project, index) => (
                  <div key={project.projectId} className="flex items-center justify-between p-4 bg-dark-border/20 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white text-sm font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-dark-text">{project.title}</h4>
                        <p className="text-sm text-dark-text-secondary">
                          {project.videos.length} video{project.videos.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-dark-text">
                        {(Math.random() * 5000 + 1000).toFixed(0)} views
                      </p>
                      <p className="text-sm text-dark-text-secondary">
                        {(Math.random() * 10 + 5).toFixed(1)}% engagement
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  )
}