import { Resend } from 'resend'
import { createAdminClient } from './supabase/admin'

const resend = new Resend(process.env.RESEND_API_KEY)

interface CompetitorChange {
  name: string
  url: string
  summaries: string[]
}

export async function sendDailyDigests() {
  const supabase = createAdminClient()
  
  // 1. Get all users
  const { data: { users }, error: usersError } = await supabase.auth.admin.listUsers()
  
  if (usersError) {
    console.error('Error fetching users:', usersError)
    return
  }

  const oneDayAgo = new Date()
  oneDayAgo.setDate(oneDayAgo.getDate() - 1)

  for (const user of users) {
    if (!user.email) continue

    // 2. Get competitors for this user
    const { data: competitors, error: competitorsError } = await supabase
      .from('competitors')
      .select('id, name, url')
      .eq('user_id', user.id)

    if (competitorsError || !competitors || competitors.length === 0) continue

    const userChanges: CompetitorChange[] = []

    // 3. For each competitor, get changes in the last 24 hours
    for (const competitor of competitors) {
      const { data: changes, error: changesError } = await supabase
        .from('changes')
        .select('summary, detected_at')
        .eq('competitor_id', competitor.id)
        .gte('detected_at', oneDayAgo.toISOString())
        .order('detected_at', { ascending: false })

      if (changesError) {
        console.error(`Error fetching changes for ${competitor.name}:`, changesError)
        continue
      }

      if (changes && changes.length > 0) {
        userChanges.push({
          name: competitor.name,
          url: competitor.url,
          summaries: changes.map(c => c.summary)
        })
      }
    }

    // 4. If there are changes, send the email
    if (userChanges.length > 0) {
      await sendEmail(user.email, userChanges)
    }
  }
}

async function sendEmail(email: string, changes: CompetitorChange[]) {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 20px; }
          .competitor { margin-bottom: 30px; }
          .competitor-name { font-size: 1.2em; font-weight: bold; color: #1e40af; }
          .competitor-url { font-size: 0.9em; color: #666; margin-bottom: 10px; }
          .summary { background: #f9fafb; padding: 15px; border-radius: 8px; border: 1px solid #e5e7eb; }
          .footer { font-size: 0.8em; color: #999; margin-top: 40px; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="color: #1e40af;">RivalWatch Daily Digest</h1>
            <p>Here are the changes detected for your competitors over the last 24 hours.</p>
          </div>
          
          ${changes.map(c => `
            <div class="competitor">
              <div class="competitor-name">${c.name}</div>
              <div class="competitor-url"><a href="${c.url}">${c.url}</a></div>
              <div class="summary">
                ${c.summaries.map(s => `
                  <div style="margin-bottom: 10px; white-space: pre-wrap;">${s}</div>
                `).join('<hr style="border: 0; border-top: 1px solid #eee; margin: 10px 0;">')}
              </div>
            </div>
          `).join('')}
          
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} RivalWatch. All rights reserved.</p>
            <p>You are receiving this because you are tracking competitors on RivalWatch.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const { data, error } = await resend.emails.send({
      from: 'RivalWatch <onboarding@resend.dev>', // Use default onboarding domain if not configured
      to: email,
      subject: 'Daily Competitor Update - RivalWatch',
      html: html,
    })

    if (error) {
      console.error(`Failed to send email to ${email}:`, error)
    } else {
      console.log(`Email sent successfully to ${email}. ID: ${data?.id}`)
    }
  } catch (error) {
    console.error(`Error sending email to ${email}:`, error)
  }
}
