import { summarizeChanges } from './src/utils/summarizer'

async function test() {
  const previous = "Acme Corp offers widgets for $10. We have 5 features."
  const current = "Acme Corp offers widgets for $12. We have 7 features, including AI."
  
  console.log('Summarizing changes...')
  try {
    const summary = await summarizeChanges(previous, current)
    console.log('--- Summary ---')
    console.log(summary)
    console.log('--- End ---')
  } catch (error) {
    console.error('Summarization failed:', error)
  }
}

test()
