import { chromium } from 'playwright'
import { createAdminClient } from './supabase/admin'
import { summarizeChanges } from './summarizer'

export async function scrapeUrl(url: string): Promise<string> {
  // Use custom browser path if provided in env, else let playwright find it
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  })

  try {
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    })
    const page = await context.newPage()
    
    // Navigate with a timeout
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })

    // Extract clean text
    const text = await page.evaluate(() => {
      // Elements to remove before extracting text
      const toRemove = ['script', 'style', 'noscript', 'iframe', 'header', 'footer', 'nav']
      toRemove.forEach((tag) => {
        const elements = document.querySelectorAll(tag)
        elements.forEach((el) => el.remove())
      })
      
      return document.body.innerText
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .join('\n')
    })

    return text
  } catch (error) {
    console.error(`Error scraping ${url}:`, error)
    throw error
  } finally {
    await browser.close()
  }
}

export async function processScrape(competitorId: string, url: string) {
  const supabase = createAdminClient()
  
  console.log(`Starting scrape for competitor ${competitorId} (${url})`)
  const newContent = await scrapeUrl(url)

  // Get the most recent snapshot
  const { data: lastSnapshot } = await supabase
    .from('snapshots')
    .select('content')
    .eq('competitor_id', competitorId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  const hasChanged = !lastSnapshot || lastSnapshot.content !== newContent

  if (hasChanged) {
    console.log(`Change detected for competitor ${competitorId}`)
    // Insert new snapshot
    const { error: insertError } = await supabase
      .from('snapshots')
      .insert({
        competitor_id: competitorId,
        content: newContent
      })

    if (insertError) {
      console.error('Error inserting snapshot:', insertError)
      throw insertError
    }

    // If there was a previous snapshot, generate a summary of changes
    if (lastSnapshot) {
      try {
        const summary = await summarizeChanges(lastSnapshot.content, newContent)
        const { error: summaryError } = await supabase
          .from('changes')
          .insert({
            competitor_id: competitorId,
            summary
          })
        
        if (summaryError) {
          console.error('Error inserting change summary:', summaryError)
        }
      } catch (summaryError) {
        console.error('Failed to generate summary:', summaryError)
      }
    }
  } else {
    console.log(`No change for competitor ${competitorId}`)
  }

  // Always update last_scraped_at
  const { error: updateError } = await supabase
    .from('competitors')
    .update({ last_scraped_at: new Date().toISOString() })
    .eq('id', competitorId)

  if (updateError) {
    console.error('Error updating competitor last_scraped_at:', updateError)
    throw updateError
  }

  return {
    hasChanged,
    previousContent: lastSnapshot?.content || null,
    newContent
  }
}

export async function scrapeAllCompetitors() {
  const supabase = createAdminClient()
  
  // Fetch all competitors
  const { data: competitors, error } = await supabase
    .from('competitors')
    .select('id, url')

  if (error) {
    console.error('Error fetching competitors for batch scrape:', error)
    throw error
  }

  console.log(`Starting batch scrape for ${competitors.length} competitors`)

  const results = []
  for (const competitor of competitors) {
    try {
      const result = await processScrape(competitor.id, competitor.url)
      results.push({ id: competitor.id, status: 'success', hasChanged: result.hasChanged })
    } catch (err: any) {
      console.error(`Failed to scrape competitor ${competitor.id}:`, err)
      results.push({ id: competitor.id, status: 'failed', error: err.message })
    }
  }

  return results
}
