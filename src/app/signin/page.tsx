'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function Signin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignin = async () => {
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    setLoading(false)

    if (error) {
      alert('ログインに失敗しました：' + error.message)
      return
    }

    // ✅ セッションが確立されたことを確認してからリダイレクト
    if (data.session) {
      router.push('/')
    }
  }

  const handleGoogle = async () => {
    setLoading(true)
    await supabase.auth.signInWithOAuth({ provider: 'google' })
  }

  return (
    <main className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Next-Todo App</h1>

      <input
        type="email"
        placeholder="メールアドレス"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      />
      <input
        type="password"
        placeholder="パスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      />

      <button
        onClick={handleSignin}
        disabled={loading}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        {loading ? 'ログイン中…' : 'ログイン'}
      </button>

      <button
        onClick={handleGoogle}
        disabled={loading}
        className="w-full bg-red-500 text-white p-2 rounded mt-2"
      >
        {loading ? '…' : 'Googleでログイン'}
      </button>

      <p className="mt-4 text-center">
        <a href="/signup" className="text-blue-600 underline">
          新規ユーザー登録はこちら
        </a>
      </p>
    </main>
  )
}
