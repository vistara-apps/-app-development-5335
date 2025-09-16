import { useState } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Button from './Button'
import Input from './Input'
import Card from './Card'

export default function CreateProjectModal({ onClose, onSubmit }) {
  const { state } = useApp()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    script: '',
    templateId: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      onSubmit(formData)
    }
  }

  const isStep1Valid = formData.title.trim() && formData.script.trim()
  const isStep2Valid = formData.templateId

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="w-full max-w-2xl max-h-screen overflow-y-auto bg-dark-surface rounded-lg border border-dark-border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <h2 className="text-lg font-semibold text-dark-text">
            Create New Project
          </h2>
          <button
            onClick={onClose}
            className="text-dark-text-secondary hover:text-dark-text"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 py-4 border-b border-dark-border">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-primary' : 'text-dark-text-secondary'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                step >= 1 ? 'bg-primary text-white' : 'bg-dark-border text-dark-text-secondary'
              }`}>
                1
              </div>
              <span className="text-sm font-medium">Project Details</span>
            </div>
            <div className={`h-px flex-1 ${step >= 2 ? 'bg-primary' : 'bg-dark-border'}`} />
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-primary' : 'text-dark-text-secondary'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                step >= 2 ? 'bg-primary text-white' : 'bg-dark-border text-dark-text-secondary'
              }`}>
                2
              </div>
              <span className="text-sm font-medium">Choose Template</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Project Title
                  </label>
                  <Input
                    placeholder="Enter project title..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Script Content
                  </label>
                  <textarea
                    className="w-full h-32 rounded-lg border border-dark-border bg-dark-surface px-3 py-2 text-sm text-dark-text placeholder:text-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                    placeholder="Enter your video script or content outline..."
                    value={formData.script}
                    onChange={(e) => setFormData({ ...formData, script: e.target.value })}
                    required
                  />
                  <p className="text-xs text-dark-text-secondary mt-1">
                    This will be used to generate your video content and scenes.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-dark-text mb-2">Choose a Template</h3>
                  <p className="text-sm text-dark-text-secondary mb-4">
                    Select a template that matches your video style and purpose.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {state.templates.map((template) => (
                    <Card 
                      key={template.templateId}
                      className={`cursor-pointer transition-all duration-150 ${
                        formData.templateId === template.templateId 
                          ? 'ring-2 ring-primary border-primary' 
                          : 'hover:border-dark-text-secondary'
                      }`}
                      onClick={() => setFormData({ ...formData, templateId: template.templateId })}
                    >
                      <div className="aspect-video bg-dark-border/30 rounded-t-lg flex items-center justify-center">
                        <div className="text-dark-text-secondary text-sm">Preview</div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-dark-text mb-1">{template.name}</h4>
                        <p className="text-sm text-dark-text-secondary">{template.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-dark-border">
            <div className="flex space-x-3">
              {step > 1 && (
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </Button>
              )}
            </div>
            
            <div className="flex space-x-3">
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="primary"
                disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
              >
                {step === 1 ? 'Next' : 'Create Project'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}