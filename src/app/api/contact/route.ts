import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const requiredFields = ['venueName', 'yourRole', 'venueType', 'locations', 'whatsapp', 'message'] as const
const submissionWindowMs = 10 * 60 * 1000
const maxSubmissionsPerWindow = 5
const submissionCounts = new Map<string, { count: number; resetAt: number }>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function POST(request: Request) {
  const clientAddress = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const currentWindow = submissionCounts.get(clientAddress)
  if (currentWindow && currentWindow.resetAt > now && currentWindow.count >= maxSubmissionsPerWindow) {
    return Response.json({ error: 'Too many requests. Please wait a few minutes and try again.' }, { status: 429 })
  }
  submissionCounts.set(clientAddress, currentWindow && currentWindow.resetAt > now
    ? { ...currentWindow, count: currentWindow.count + 1 }
    : { count: 1, resetAt: now + submissionWindowMs })

  const gmailUser = process.env.GMAIL_USER
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
  const contactEmail = process.env.CONTACT_EMAIL || 'behroz.ahmed97@gmail.com'

  if (!gmailUser || !gmailAppPassword) {
    return Response.json({ error: 'Contact email is not configured yet. Please try again later.' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Please submit a valid contact form.' }, { status: 400 })
  }

  if (!isRecord(body)) {
    return Response.json({ error: 'Please submit a valid contact form.' }, { status: 400 })
  }

  // Quietly accept automated submissions caught by the form honeypot.
  if (typeof body.website === 'string' && body.website.trim()) {
    return Response.json({ success: true })
  }

  const values: Record<(typeof requiredFields)[number], string> = Object.fromEntries(
    requiredFields.map((field) => [field, typeof body[field] === 'string' ? body[field].trim() : ''])
  ) as Record<(typeof requiredFields)[number], string>

  if (requiredFields.some((field) => !values[field])) {
    return Response.json({ error: 'Please complete all required fields.' }, { status: 400 })
  }

  if (values.venueName.length > 120 || values.yourRole.length > 80 || values.venueType.length > 80 || values.locations.length > 40 || values.whatsapp.length > 40 || values.message.length > 3000) {
    return Response.json({ error: 'One or more fields are too long. Please shorten them and try again.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return Response.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  if (!/^(\+92|0)?3\d{9}$/.test(values.whatsapp.replace(/\s/g, ''))) {
    return Response.json({ error: 'Please provide a valid Pakistan mobile number.' }, { status: 400 })
  }

  if (values.message.length < 20) {
    return Response.json({ error: 'Please tell us a little more (at least 20 characters).' }, { status: 400 })
  }

  const painPoints = Array.isArray(body.painPoints)
    ? body.painPoints.filter((point): point is string => typeof point === 'string').slice(0, 10)
    : []
  if (painPoints.length === 0 || painPoints.some((point) => point.length > 120)) {
    return Response.json({ error: 'Please select at least one menu challenge.' }, { status: 400 })
  }

  const fields = [
    ['Venue name', values.venueName],
    ['Role', values.yourRole],
    ['Venue type', values.venueType],
    ['Number of locations', values.locations],
    ['WhatsApp', values.whatsapp],
    ['Email', email || 'Not provided'],
    ['Menu challenges', painPoints.join(', ')],
    ['What success looks like', values.message],
  ] as const

  const text = fields.map(([label, value]) => `${label}:\n${value}`).join('\n\n')
  const html = `
    <div style="font-family:Arial,sans-serif;color:#18342c;max-width:640px;margin:auto">
      <h1 style="font-size:22px;margin:0 0 8px">New ScanSavvy contact request</h1>
      <p style="margin:0 0 24px;color:#596a60">A visitor submitted the website contact form.</p>
      <table style="width:100%;border-collapse:collapse">
        ${fields.map(([label, value]) => `<tr><th align="left" valign="top" style="width:190px;padding:12px;border:1px solid #dde4dd;background:#f5f7f2">${escapeHtml(label)}</th><td style="padding:12px;border:1px solid #dde4dd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join('')}
      </table>
    </div>
  `

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailAppPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  try {
    await transporter.sendMail({
      from: { name: 'ScanSavvy Website', address: gmailUser },
      to: contactEmail,
      replyTo: email || undefined,
      subject: `New contact request — ${values.venueName}`,
      text,
      html,
    })
    return Response.json({ success: true })
  } catch (error) {
    console.error('Contact email delivery failed:', error instanceof Error ? error.message : 'Unknown mail error')
    return Response.json({ error: 'We couldn’t send your request. Please try WhatsApp or try again shortly.' }, { status: 502 })
  }
}
