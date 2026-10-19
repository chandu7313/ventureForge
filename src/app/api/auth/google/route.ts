import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { signToken } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { credential } = await request.json()
    if (!credential) {
      return NextResponse.json({ message: 'Missing credential' }, { status: 400 })
    }

    // We receive an access_token from the client, so we use the userinfo endpoint
    const googleRes = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo`, {
      headers: { Authorization: `Bearer ${credential}` }
    })
    const googleData = await googleRes.json()

    if (!googleData.email) {
      return NextResponse.json({ message: 'Invalid google token' }, { status: 401 })
    }

    const email = googleData.email
    const name = googleData.name || 'Google User'

    let user = await db.user.findUnique({ where: { email } })
    if (!user) {
      user = await db.user.create({
        data: {
          email,
          name,
          password: '', // No password for OAuth
          plan: 'FREE',
        },
      })
    }

    const token = await signToken(user.id)
    return NextResponse.json({ token, user: { id: user.id, email: user.email, name: user.name } })
  } catch (error) {
    console.error('Google Auth error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
