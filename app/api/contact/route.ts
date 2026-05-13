import { NextRequest } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(1, 'Name ist erforderlich'),
  email: z.string().email('Ungültige E-Mail-Adresse'),
  message: z.string().min(1, 'Nachricht ist erforderlich'),
})

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Ungültiger Request-Body' }, { status: 400 })
  }

  const result = schema.safeParse(body)
  if (!result.success) {
    return Response.json(
      { error: result.error.errors[0].message },
      { status: 422 }
    )
  }

  const { name, email, message } = result.data

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_RECEIVER_EMAIL } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_RECEIVER_EMAIL) {
    return Response.json({ error: 'Server-Konfigurationsfehler' }, { status: 500 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  })

  try {
    await transporter.sendMail({
      from: `"${name}" <${GMAIL_USER}>`,
      to: CONTACT_RECEIVER_EMAIL,
      replyTo: email,
      subject: `Neue Kontaktanfrage von ${name}`,
      text: `Name: ${name}\nE-Mail: ${email}\n\nNachricht:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>E-Mail:</strong> ${email}</p><p><strong>Nachricht:</strong></p><p>${message.replace(/\n/g, '<br>')}</p>`,
    })

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'E-Mail konnte nicht gesendet werden' }, { status: 500 })
  }
}
