import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    
    // In a full implementation, you would generate a unique token and save it.
    // We will just use the report ID as the token for now, or you could add a shareToken field to Report.
    
    return NextResponse.json({ 
      shareUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/public/${id}`
    })
  } catch (error) {
    console.error('Error sharing report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // In a full implementation, you would remove the shareToken.
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error unsharing report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
