import React from 'react'
import { Clock, FileText, MessageSquare, Video } from 'lucide-react'

const mockHistory = [
  {
    id: 1,
    title: 'AI in Marketing',
    format: 'twitter',
    createdAt: '2 hours ago',
    preview: 'Thread about AI transforming marketing...'
  },
  {
    id: 2,
    title: 'Remote Work Guide',
    format: 'linkedin',
    createdAt: '1 day ago',
    preview: 'Professional post about remote work best practices...'
  },
  {
    id: 3,
    title: 'Product Launch',
    format: 'video',
    createdAt: '3 days ago',
    preview: 'Video script for product announcement...'
  }
]

const formatIcons = {
  twitter: MessageSquare,
  linkedin: FileText,
  video: Video
}

export function ContentHistory() {
  return (
    <div className="card">
      <h3 className="text-lg font-medium text-text-primary mb-4">Recent Content</h3>
      
      {mockHistory.length === 0 ? (
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-text-secondary mx-auto mb-4 opacity-50" />
          <p className="text-text-secondary">No content created yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockHistory.map((item) => {
            const IconComponent = formatIcons[item.format as keyof typeof formatIcons]
            
            return (
              <div
                key={item.id}
                className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start space-x-3">
                  <IconComponent className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text-primary truncate">{item.title}</h4>
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">{item.preview}</p>
                    <p className="text-xs text-text-secondary mt-2">{item.createdAt}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}