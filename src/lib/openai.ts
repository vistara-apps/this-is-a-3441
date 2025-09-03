import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key',
  dangerouslyAllowBrowser: true,
})

export async function summarizeContent(content: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a content summarization expert. Create concise, engaging summaries suitable for social media.'
        },
        {
          role: 'user',
          content: `Please summarize this content in a clear, engaging way: ${content}`
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || 'Could not generate summary'
  } catch (error) {
    console.error('Error summarizing content:', error)
    throw new Error('Failed to summarize content')
  }
}

export async function transformToFormat(content: string, format: string): Promise<string> {
  const formatPrompts = {
    twitter: 'Transform this content into an engaging Twitter thread with numbered tweets, emojis, and hashtags.',
    linkedin: 'Transform this content into a professional LinkedIn post with bullet points, insights, and a call to action.',
    video: 'Transform this content into a video script with hook, main points, and call to action. Include timing notes.'
  }

  const prompt = formatPrompts[format as keyof typeof formatPrompts] || formatPrompts.twitter

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a social media content expert. ${prompt}`
        },
        {
          role: 'user',
          content: content
        }
      ],
      max_tokens: 800,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || 'Could not transform content'
  } catch (error) {
    console.error('Error transforming content:', error)
    throw new Error('Failed to transform content')
  }
}