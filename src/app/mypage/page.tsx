'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'

export default function MyPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const u = supabase.auth.getUser().then((r) => setUser(r.data.user))
  }, [])

  const handleSignout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/signin'
  }

  if (!user) return <div>読み込み中...</div>

  return (
    <main className="p-4 max-w-sm mx-auto">
      <h1 className="text-xl font-bold mb-4">マイページ</h1>

      <p><strong>メール：</strong>{user.email}</p>
      <p><strong>ユーザー名：</strong>{user.user_metadata.username || '-'}</p>
      <p><strong>最終ログイン：</strong>{user.last_sign_in_at || '-'}</p>

      <div className="mt-4">
        <button
          onClick={handleSignout}
          className="w-full bg-red-600 text-white p-2 rounded"
        >
          ログアウト
        </button>
      </div>

      <Link href="/" className="mt-4 block text-blue-600 underline text-center">
        TODO一覧へ戻る
      </Link>
    </main>
  )
}
