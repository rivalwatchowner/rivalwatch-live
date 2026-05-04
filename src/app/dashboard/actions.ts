'use server'

import { processScrape } from '@/utils/scraper'
import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addCompetitor(formData: FormData) {
  const supabase = await createClient()
  const url = formData.get('url') as string
  const name = formData.get('name') as string

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthenticated')

  // Check if user already has 3 competitors (free plan)
  const { count } = await supabase
    .from('competitors')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  if (count !== null && count >= 3) {
    return { error: 'Free plan limit reached (max 3 competitors)' }
  }

  const { data: competitor, error } = await supabase
    .from('competitors')
    .insert({
      user_id: user.id,
      url,
      name
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  try {
    // Initial scrape
    await processScrape(competitor.id, competitor.url)
  } catch (scrapeError) {
    console.error('Initial scrape failed:', scrapeError)
    // We don't want to fail the whole action if the initial scrape fails, 
    // but the user should know.
  }

  revalidatePath('/dashboard')
  return { success: true }
}

export async function refreshCompetitor(competitorId: string, url: string) {
  try {
    await processScrape(competitorId, url)
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
