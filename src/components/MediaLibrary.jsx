import { useState } from 'react'
import { Search, Filter, Video as VideoIcon, Music, Image as ImageIcon } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Input from './Input'
import Button from './Button'
import Card from './Card'

export default function MediaLibrary() {
  const { state } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', name: 'All', icon: Filter },
    { id: 'video', name: 'Videos', icon: VideoIcon },
    { id: 'audio', name: 'Audio', icon: Music },
    { id: 'image', name: 'Images', icon: ImageIcon },
  ]

  const filteredAssets = state.mediaAssets.filter(asset => {
    const matchesSearch = searchQuery === '' || 
      asset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesFilter = activeFilter === 'all' || asset.type === activeFilter
    return matchesSearch && matchesFilter
  })

  const getAssetIcon = (type) => {
    switch (type) {
      case 'video': return VideoIcon
      case 'audio': return Music
      case 'image': return ImageIcon
      default: return Filter
    }
  }

  const handleAssetClick = (asset) => {
    // In a real app, this would add the asset to the timeline
    console.log('Adding asset to timeline:', asset)
  }

  return (
    <div className="p-4 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="font-medium text-dark-text mb-3">Media Library</h3>
        
        {/* Search */}
        <div className="mb-3">
          <Input
            icon={Search}
            placeholder="Search media..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center justify-center p-2 rounded-lg text-xs font-medium transition-colors duration-150 ${
                activeFilter === filter.id
                  ? 'bg-primary text-white'
                  : 'bg-dark-border/30 text-dark-text-secondary hover:text-dark-text hover:bg-dark-border/50'
              }`}
            >
              <filter.icon size={14} className="mr-1" />
              {filter.name}
            </button>
          ))}
        </div>
      </div>

      {/* Assets Grid */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map((asset) => {
            const IconComponent = getAssetIcon(asset.type)
            return (
              <Card
                key={asset.assetId}
                variant="media"
                className="cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all duration-150"
                onClick={() => handleAssetClick(asset)}
              >
                <div className="aspect-square bg-dark-border/30 flex items-center justify-center">
                  <IconComponent size={24} className="text-dark-text-secondary" />
                </div>
                <div className="p-2">
                  <p className="text-xs text-dark-text truncate">
                    {asset.url.split('/').pop().split('.')[0]}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {asset.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs px-1.5 py-0.5 bg-dark-border/50 text-dark-text-secondary rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {filteredAssets.length === 0 && (
          <div className="text-center py-8">
            <Filter size={32} className="text-dark-text-secondary mx-auto mb-2" />
            <p className="text-sm text-dark-text-secondary">No media found</p>
          </div>
        )}
      </div>

      {/* Upload Button */}
      <div className="mt-4 pt-4 border-t border-dark-border">
        <Button variant="outline" className="w-full">
          Upload Media
        </Button>
      </div>
    </div>
  )
}