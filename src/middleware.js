// import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
// import { NextResponse } from 'next/server'

// export async function middleware(req) {
//   const res = NextResponse.next()
//   const supabase = createMiddlewareClient({ req, res })

//   const { data: { session }} = await supabase.auth.getSession()
//   const { pathname } = req.nextUrl

//   // Protected routes
//   const protectedRoutes = ['/dashboard']
//   // Public routes
//   const publicRoutes = ['/auth/login', '/signup', '/magic-link']

//   if (!session && protectedRoutes.some(route => pathname.startsWith(route))) {
//     return NextResponse.redirect(new URL('/auth/login', req.url))
//   }

//   if (session && publicRoutes.includes(pathname)) {
//     return NextResponse.redirect(new URL('/dashboard', req.url))
//   }

//   return res
// }

// middleware.js

// import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
// import { NextResponse } from 'next/server'

// export async function middleware(req) {
//   const res = NextResponse.next()
//   const supabase = createMiddlewareClient({ req, res })

//   const { data: { session } } = await supabase.auth.getSession()

//   if (!session && req.nextUrl.pathname.startsWith('/dashboard')) {
//     return NextResponse.redirect(new URL('/auth/login', req.url))
//   }

//   return res
// }




// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

export async function middleware(request) {
  const response = NextResponse.next()
  const supabase = createMiddlewareClient({ req: request, res: response })

  const { data: { session }, error } = await supabase.auth.getSession()

  // Handle auth callback route
  if (request.nextUrl.pathname.startsWith('/auth/callback')) {
    if (error) {
      return NextResponse.redirect(new URL(
        '/auth/login?error=session_retrieval',
        request.url
      ))
    }
    return response
  }

  // Rest of your middleware logic...
}