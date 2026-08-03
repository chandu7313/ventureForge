import { NextResponse } from 'next/server';
import dns from 'dns';
import { promisify } from 'util';

const resolve = promisify(dns.resolve);

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const domain = searchParams.get('domain');
    
    if (!domain) {
      return NextResponse.json({ data: { available: false } }, { status: 400 });
    }
    
    try {
      // If DNS resolves, it is definitely registered/taken
      await resolve(domain);
      return NextResponse.json({ data: { available: false } });
    } catch (err: any) {
      // ENOTFOUND means the domain has no DNS records.
      // While it might still be registered without nameservers, 
      // this is a sufficient heuristic for an instant UI checker.
      if (err.code === 'ENOTFOUND') {
        return NextResponse.json({ data: { available: true } });
      }
      return NextResponse.json({ data: { available: false } });
    }
  } catch (error) {
    console.error('Domain check error:', error);
    return NextResponse.json({ data: { available: false } }, { status: 500 });
  }
}
