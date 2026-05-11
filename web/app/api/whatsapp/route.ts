import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { phone, apikey, message } = await req.json()

  if (!phone || !apikey || !message) {
    return NextResponse.json({ error: 'Faltan parámetros: phone, apikey, message' }, { status: 400 })
  }

  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('phone',  phone)
  url.searchParams.set('apikey', apikey)
  url.searchParams.set('text',   message)

  try {
    const res = await fetch(url.toString())
    const text = await res.text()

    // CallMeBot devuelve texto plano — "Message queued" es éxito
    if (!res.ok || text.toLowerCase().includes('error')) {
      return NextResponse.json({ error: text }, { status: 400 })
    }

    return NextResponse.json({ success: true, response: text })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error desconocido'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
