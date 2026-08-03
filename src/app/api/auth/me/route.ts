import { NextResponse } from 'next/server'
import { getUser } from '@/lib/auth'

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }
    return NextResponse.json(user)
  } catch (error) {
    console.error('Error in /auth/me:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
