import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
export function useTable<T>(table: string, fallback: T[], order = 'id'): T[] {
  const [rows, setRows] = useState<T[]>(fallback)
  useEffect(() => {
    if (!supabase) return
    supabase.from(table).select('*').order(order).then(({ data }) => { if (data?.length) setRows(data as T[]) })
  }, [table, order])
  return rows
}
