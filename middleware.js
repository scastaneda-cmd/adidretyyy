import { NextResponse } from 'next/server'

export function middleware(request) {
  const url = request.nextUrl
  const adParam = url.searchParams.get('ad')

  // Redirect ONLY when ?ad=ad
  if (adParam === 'ad') {
    return NextResponse.redirect(
      'https://YOUR-DESTINATION-LINK-HERE',
      { status: 301 }
    )
  }

  // Default redirect
  return NextResponse.redirect(
    'https://YOUR-DEFAULT-LINK-HERE',
    { status: 302 }
  )
}

export const config = {
  matcher: ['/']
}
