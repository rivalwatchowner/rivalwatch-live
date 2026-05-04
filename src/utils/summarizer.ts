import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export async function summarizeChanges(previousContent: string, newContent: string): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('ANTHROPIC_API_KEY is not set. Returning placeholder summary.')
    return 'Summary not available (API key missing).'
  }

  const systemPrompt = "You are a competitive intelligence analyst. Summarize what changed on this competitor's website in 3–5 plain English bullet points. Focus on pricing, features, and messaging changes."
  
  const userPrompt = `
Compare the following two versions of a competitor's website content and summarize the changes.

PREVIOUS CONTENT:
${previousContent}

NEW CONTENT:
${newContent}
`

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        { role: "user", content: userPrompt }
      ],
    })

    // Handle potential content blocks
    const content = message.content[0]
    if (content.type === 'text') {
      return content.text
    } else {
      return 'Could not generate text summary.'
    }
  } catch (error) {
    console.error('Error calling Claude API:', error)
    throw error
  }
}
