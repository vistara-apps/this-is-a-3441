import React, { useState } from 'react'
import { Link, FileText, MessageSquare, Video, Copy, Check } from 'lucide-react'

const formatOptions = [
  { id: 'twitter', name: 'Twitter Thread', icon: MessageSquare, description: 'Engaging tweet threads' },
  { id: 'linkedin', name: 'LinkedIn Post', icon: FileText, description: 'Professional posts' },
  { id: 'video', name: 'Video Script', icon: Video, description: 'Speaking points & hooks' },
]

export function ContentProcessor() {
  const [inputType, setInputType] = useState<'url' | 'text'>('url')
  const [inputValue, setInputValue] = useState('')
  const [selectedFormat, setSelectedFormat] = useState('twitter')
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const handleProcess = async () => {
    if (!inputValue.trim()) return

    setProcessing(true)
    setResult('')

    try {
      // Simulate AI processing (replace with actual OpenAI integration)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockResult = generateMockContent(selectedFormat, inputValue)
      setResult(mockResult)
    } catch (error) {
      console.error('Error processing content:', error)
    } finally {
      setProcessing(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const generateMockContent = (format: string, input: string) => {
    const formats = {
      twitter: `🧵 THREAD: ${input.slice(0, 50)}...

1/ Here's the key insight that caught my attention:

${input.slice(0, 100)}...

2/ Why this matters for your business:

• Increased efficiency
• Better user experience  
• Competitive advantage

3/ The takeaway:

Start implementing these strategies today. Your future self will thank you.

What's your experience with this? Share below! 👇`,

      linkedin: `💡 ${input.slice(0, 80)}...

I just came across some fascinating insights that I had to share with my network.

🔍 The main points:

${input.slice(0, 150)}...

📈 Key implications:
• Strategic advantage in today's market
• Improved operational efficiency
• Enhanced customer satisfaction

💭 My thoughts:
This aligns perfectly with what we're seeing in the industry. Companies that embrace these principles are positioning themselves for long-term success.

What's your take on this? I'd love to hear your perspective in the comments.

#Business #Strategy #Innovation`,

      video: `🎬 VIDEO SCRIPT OUTLINE

Hook (0-3 seconds):
"What if I told you that ${input.slice(0, 50)}..."

Problem Setup (3-15 seconds):
Most people struggle with this because...

Solution Introduction (15-30 seconds):
Here's what I discovered: ${input.slice(0, 100)}...

Main Content (30-90 seconds):
• Point 1: [Key insight]
• Point 2: [Supporting evidence]  
• Point 3: [Practical application]

Call to Action (90-100 seconds):
Try this strategy and let me know your results in the comments!

Visual Notes:
- Use dynamic text overlays
- Include relevant b-roll footage
- Keep energy high throughout`
    }

    return formats[format as keyof typeof formats] || 'Content processed successfully!'
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Create Content</h2>
        
        {/* Input Type Selection */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setInputType('url')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              inputType === 'url' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            <Link className="w-4 h-4" />
            <span>URL</span>
          </button>
          <button
            onClick={() => setInputType('text')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              inputType === 'text' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Text</span>
          </button>
        </div>

        {/* Input Field */}
        <div className="mb-6">
          {inputType === 'url' ? (
            <input
              type="url"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter article URL, blog post, or video link..."
              className="input-field"
            />
          ) : (
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Paste your content here (article text, transcript, etc.)..."
              rows={6}
              className="input-field resize-none"
            />
          )}
        </div>

        {/* Format Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-text-primary mb-4">Choose Output Format</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {formatOptions.map((format) => (
              <button
                key={format.id}
                onClick={() => setSelectedFormat(format.id)}
                className={`p-4 rounded-md border-2 transition-all text-left ${
                  selectedFormat === format.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <format.icon className={`w-6 h-6 mb-2 ${
                  selectedFormat === format.id ? 'text-primary' : 'text-text-secondary'
                }`} />
                <h4 className="font-medium text-text-primary">{format.name}</h4>
                <p className="text-sm text-text-secondary">{format.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Process Button */}
        <button
          onClick={handleProcess}
          disabled={!inputValue.trim() || processing}
          className="btn-primary w-full disabled:opacity-50"
        >
          {processing ? 'Processing...' : 'Create Content'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-text-primary">Generated Content</h3>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          <div className="bg-gray-50 rounded-md p-4">
            <pre className="whitespace-pre-wrap text-text-primary font-mono text-sm">{result}</pre>
          </div>
        </div>
      )}
    </div>
  )
}