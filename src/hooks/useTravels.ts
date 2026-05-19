import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

export interface TravelRecord {
  id: number
  user_id: string
  place_name: string
  lat: number
  lng: number
  description: string
  visit_date: string
  photos: string[]
  created_at: string
}

export type TravelInput = Pick<TravelRecord, 'place_name' | 'lat' | 'lng' | 'description' | 'visit_date' | 'photos'>

export function useTravels() {
  const { user } = useAuth()
  const [records, setRecords] = useState<TravelRecord[]>([])
  const [loading, setLoading] = useState(true)

  const fetchRecords = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('travel_records')
      .select('*')
      .eq('user_id', user.id)
      .order('visit_date', { ascending: false })

    setRecords(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchRecords()
  }, [fetchRecords])

  const addRecord = async (input: TravelInput) => {
    const { data, error } = await supabase
      .from('travel_records')
      .insert({ ...input, user_id: user!.id })
      .select()
      .single()

    if (error) throw error
    setRecords(prev => [data, ...prev])
    return data
  }

  const updateRecord = async (id: number, input: TravelInput) => {
    const { data, error } = await supabase
      .from('travel_records')
      .update(input)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    setRecords(prev => prev.map(r => r.id === id ? data : r))
    return data
  }

  const deleteRecord = async (id: number) => {
    const { error } = await supabase
      .from('travel_records')
      .delete()
      .eq('id', id)

    if (error) throw error
    setRecords(prev => prev.filter(r => r.id !== id))
  }

  return { records, loading, addRecord, updateRecord, deleteRecord, refresh: fetchRecords }
}
