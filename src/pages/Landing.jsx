import { Link } from 'react-router-dom'
import { VideoIcon, Sparkles, Users, BarChart3, Mic, Palette } from 'lucide-react'
import Button from '../components/Button'

export default function Landing() {
  const features = [
    {
      icon: VideoIcon,
      title: 'Automated Video Generation',
      description: 'Transform scripts into professional videos with AI-powered scene selection and transitions.'
    },
    {
      icon: Palette,
      title: 'Rich Media Library',
      description: 'Access thousands of royalty-free videos, images, audio tracks, and animations.'
    },
    {
      icon: Users,
      title: 'Interactive Elements',
      description: 'Add quizzes, clickable hotspots, and CTAs to boost audience engagement.'
    },
    {
      icon: Mic,
      title: 'AI Narration & Lip-Sync',
      description: 'Generate natural-sounding voiceovers with perfect lip-sync for avatars.'
    },
    {
      icon: Sparkles,
      title: 'Customizable Templates',
      description: 'Choose from professionally designed templates that match your brand.'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track engagement, completion rates, and optimize your content strategy.'
    }
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="border-b border-dark-border bg-dark-surface/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <VideoIcon size={20} className="text-white" />
              </div>
              <span className="ml-2 text-xl font-bold text-dark-text">VidSpark AI</span>
            </div>
            <Link to="/dashboard">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-medium mb-8">
            <Sparkles size={16} className="mr-2" />
            AI-Powered Video Creation Platform
          </div>
          
          <h1 className="text-5xl font-bold text-dark-text mb-6 leading-tight">
            Generate Interactive Videos
            <br />
            <span className="text-accent">Automatically</span>
          </h1>
          
          <p className="text-xl text-dark-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
            Engage Your Audience Effortlessly. Transform scripts into professional interactive videos 
            with AI-powered automation, rich media libraries, and comprehensive analytics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start Creating Videos
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-dark-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark-text mb-4">
              Everything You Need to Create Engaging Videos
            </h2>
            <p className="text-lg text-dark-text-secondary max-w-2xl mx-auto">
              From automated generation to detailed analytics, VidSpark AI provides 
              all the tools you need to create professional interactive videos.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-dark-surface border border-dark-border rounded-lg">
                <div className="w-12 h-12 bg-accent/10 border border-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-dark-text mb-2">
                  {feature.title}
                </h3>
                <p className="text-dark-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-dark-text mb-4">
            Ready to Transform Your Content Strategy?
          </h2>
          <p className="text-lg text-dark-text-secondary mb-8">
            Join thousands of creators and marketers who are already using VidSpark AI 
            to create engaging interactive videos that drive results.
          </p>
          <Link to="/dashboard">
            <Button variant="accent" size="lg">
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border bg-dark-surface py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <VideoIcon size={14} className="text-white" />
            </div>
            <span className="ml-2 font-bold text-dark-text">VidSpark AI</span>
          </div>
          <p className="text-dark-text-secondary">
            © 2024 VidSpark AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}