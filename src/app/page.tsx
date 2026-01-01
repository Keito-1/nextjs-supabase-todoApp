'use client'
import { useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Home() {
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase.from('todos').select('*')
      console.log(data, error)
    }
    fetchData()
  }, [])

  return <div>TODOアプリセットアップ完了！</div>
}
