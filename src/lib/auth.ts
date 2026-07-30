import { SignJWT, jwtVerify } from 'jose'
import { db } from './db'

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-min-32-characters')

export async function signToken(userId: string): Promise<string> {
  return await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secretKey)
}

export async function verifyToken(token: string): Promise<{ userId: string } | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey)
    return payload as { userId: string }
  } catch (error) {
    return null
  }
}

export async function getUser(request: Request) {
  let token = ''
  
  const authHeader = request.headers.get('Authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1]
  } else {
    // Check cookies (for Server Components / API Routes using cookies)
    const cookieHeader = request.headers.get('cookie')
    if (cookieHeader) {
      const match = cookieHeader.match(/token=([^;]+)/)
      if (match) token = match[1]
    }
  }

  if (!token) return null

  const payload = await verifyToken(token)
  if (!payload) return null

  return await db.user.findUnique({
    where: { id: payload.userId }
  })
}
