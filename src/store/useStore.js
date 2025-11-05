import { create } from 'zustand'
import { supabase } from '../lib/supabase'

const useStore = create((set, get) => ({
  strategies: [],
  trades: [],
  journals: [],
  loading: false,

  // Load data from Supabase
  loadStrategies: async () => {
    set({ loading: true })
    const { data, error } = await supabase.from('strategies').select('*')
    if (!error) set({ strategies: data || [] })
    set({ loading: false })
  },

  loadTrades: async () => {
    set({ loading: true })
    const { data, error } = await supabase.from('trades').select('*')
    if (!error) set({ trades: data || [] })
    set({ loading: false })
  },

  loadJournals: async () => {
    set({ loading: true })
    const { data, error } = await supabase.from('journals').select('*')
    if (!error) set({ journals: data || [] })
    set({ loading: false })
  },

  // Add strategy
  addStrategy: async (strategy) => {
    const newStrategy = {
      name: strategy.name,
      description: strategy.description
    }
    
    const { data, error } = await supabase
      .from('strategies')
      .insert([newStrategy])
      .select()
    
    if (!error && data) {
      set(state => ({ strategies: [...state.strategies, data[0]] }))
    } else {
      console.error('Error adding strategy:', error)
    }
  },

  // Edit strategy
  editStrategy: async (strategyId, updatedStrategy) => {
    const { error } = await supabase
      .from('strategies')
      .update({
        name: updatedStrategy.name,
        description: updatedStrategy.description
      })
      .eq('id', strategyId)
    
    if (!error) {
      set(state => ({
        strategies: state.strategies.map(s => 
          s.id === strategyId ? { ...s, ...updatedStrategy } : s
        )
      }))
    } else {
      console.error('Error editing strategy:', error)
    }
  },

  // Archive strategy
  archiveStrategy: async (strategyId) => {
    const { error } = await supabase
      .from('strategies')
      .update({ archived: true })
      .eq('id', strategyId)
    
    if (!error) {
      set(state => ({
        strategies: state.strategies.map(s => 
          s.id === strategyId ? { ...s, archived: true } : s
        )
      }))
    } else {
      console.error('Error archiving strategy:', error)
    }
  },

  // Add trade
  addTrade: async (trade) => {
    const newTrade = {
      strategy_id: trade.strategyId,
      outcome: trade.outcome,
      amount: trade.amount,
      notes: trade.notes
    }
    
    const { data, error } = await supabase
      .from('trades')
      .insert([newTrade])
      .select()
    
    if (!error && data) {
      set(state => ({ trades: [...state.trades, data[0]] }))
    } else {
      console.error('Error adding trade:', error)
    }
  },

  // Add journal
  addJournal: async (journal) => {
    const currentUser = localStorage.getItem('trading-user')
    const newJournal = {
      user: currentUser,
      date: journal.date,
      content: journal.content,
      mood: journal.mood,
      pnl: journal.pnl
    }
    
    const { data, error } = await supabase
      .from('journals')
      .insert([newJournal])
      .select()
    
    if (!error && data) {
      set(state => ({ journals: [...state.journals, data[0]] }))
    } else {
      console.error('Error adding journal:', error)
    }
  },

  // Initialize data
  initializeData: async () => {
    await Promise.all([
      get().loadStrategies(),
      get().loadTrades(),
      get().loadJournals()
    ])
  }
}))

export default useStore