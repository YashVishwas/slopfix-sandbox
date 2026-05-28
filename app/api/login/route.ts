import { NextResponse } from 'next/server'

const password = 'hardcoded-password'
const sessionSecret = 'dev-session-secret'

export async function POST(request: Request) {
  const body = await request.json()

  if (body.email && body.password === password) {
    return NextResponse.json({
      ok: true,
      token: sessionSecret,
    })
  }

  return NextResponse.json({ ok: false }, { status: 401 })
}
