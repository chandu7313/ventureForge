import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { signToken } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { credential } = await request.json()
    if (!credential) {
      return NextResponse.json({ message: 'Missing credential' }, { status: 400 })
    }

    let email: string | undefined
    let name: string | undefined

    console.log('[Google Auth] Received credential:', credential ? `${credential.substring(0, 15)}... (len ${credential.length})` : 'null')

    if (credential.includes('.')) {
      // ID Token (JWT format)
      console.log('[Google Auth] Validating as ID Token via tokeninfo...')
      const tokenInfoRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`)
      const tokenInfo = await tokenInfoRes.json()
      console.log('[Google Auth] tokeninfo response:', tokenInfo)
      email = tokenInfo.email
      name = tokenInfo.name
    } else {
      // Access Token (OAuth2 userinfo format)
      console.log('[Google Auth] Validating as Access Token via userinfo...')
      const googleRes = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo`, {
        headers: { Authorization: `Bearer ${credential}` }
      })
      const googleData = await googleRes.json()
      console.log('[Google Auth] userinfo status:', googleRes.status, 'data:', googleData)
      email = googleData.email
      name = googleData.name
    }

    if (!email) {
      console.warn('[Google Auth] No email extracted from Google response!')
      return NextResponse.json({ message: 'Invalid google token' }, { status: 401 })
    }

    name = name || 'Google User'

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
