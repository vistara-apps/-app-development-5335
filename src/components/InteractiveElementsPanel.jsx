import { useState } from 'react'
import { MousePointer, HelpCircle, ExternalLink, BarChart3, Plus } from 'lucide-react'
import Button from './Button'
import Card from './Card'

export default function InteractiveElementsPanel() {
  const [elements, setElements] = useState([
    { id: 'cta-1', type: 'cta', title: 'Learn More', time: 45 },
    { id: 'quiz-1', type: 'quiz', title: 'Quick Quiz', time: 90 },
  ])

  const elementTypes = [
    { id: 'cta', name: 'Call to Action', icon: ExternalLink, description: 'Add clickable buttons' },
    { id: 'quiz', name: 'Quiz', icon: HelpCircle, description: 'Interactive questions' },
    { id: 'hotspot', name: 'Hotspot', icon: MousePointer, description: 'Clickable areas' },
    { id: 'poll', name: 'Poll', icon: BarChart3, description: 'Audience voting' },
  ]

  const getElementIcon = (type) => {
    const elementType = elementTypes.find(t => t.id === type)
    return elementType ? elementType.icon : MousePointer
  }

  const addElement = (type) => {
    const newElement = {
      id: `${type}-${Date.now()}`,
      type,
      title: `New ${elementTypes.find(t => t.id === type)?.name}`,
      time: 60
    }
    setElements([...elements, newElement])
  }

  return (
    <div className="p-4 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="font-medium text-dark-text mb-3">Interactive Elements</h3>
        
        {/* Add Element Types */}
        <div className="space-y-2 mb-4">
          {elementTypes.map((type) => (
            <Button
              key={type.id}
              variant="outline"
              className="w-full justify-start text-left h-auto p-3"
              onClick={() => addElement(type.id)}
            >
              <div className="flex items-start">
                <type.icon size={16} className="mr-3 mt-0.5 text-dark-text-secondary" />
                <div>
                  <div className="font-medium text-dark-text">{type.name}</div>
                  <div className="text-xs text-dark-text-secondary">{type.description}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Current Elements */}
      <div className="flex-1 overflow-auto">
        <h4 className="text-sm font-medium text-dark-text mb-3">Current Elements</h4>
        
        {elements.length === 0 ? (
          <div className="text-center py-8">
            <MousePointer size={32} className="text-dark-text-secondary mx-auto mb-2" />
            <p className="text-sm text-dark-text-secondary">No interactive elements</p>
          </div>
        ) : (
          <div className="space-y-2">
            {elements.map((element) => {
              const IconComponent = getElementIcon(element.type)
              return (
                <Card key={element.id} className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <IconComponent size={16} className="text-dark-text-secondary mr-2" />
                      <div>
                        <p className="text-sm font-medium text-dark-text">{element.title}</p>
                        <p className="text-xs text-dark-text-secondary">
                          At {Math.floor(element.time / 60)}:{(element.time % 60).toString().padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                    <button className="text-dark-text-secondary hover:text-dark-text">
                      <Plus size={14} className="rotate-45" />
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}