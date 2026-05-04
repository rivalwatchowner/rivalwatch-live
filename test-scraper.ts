import { scrapeUrl } from './src/utils/scraper'

async function test() {
  const url = 'https://example.com'
  console.log(`Scraping ${url}...`)
  try {
    const text = await scrapeUrl(url)
    console.log('--- Scraped Content ---')
    console.log(text)
    console.log('--- End ---')
  } catch (error) {
    console.error('Scrape failed:', error)
  }
}

test()
