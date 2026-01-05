// middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // 初期レスポンス（cookie保持のために必要）
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // Supabaseクライアント作成（SSRモード）
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  // ユーザー取得
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  // 未ログインでsignin/signupページ以外にアクセスした場合、signinにリダイレクト
  if (!user && !pathname.startsWith('/signin') && !pathname.startsWith('/signup')) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }

  return response
}

// middlewareの適用対象ルート
export const config = {
  matcher: ['/', '/todos/:path*', '/mypage'],
}
