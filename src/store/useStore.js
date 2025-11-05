import { create } from "zustand";
import { supabase } from "../supabaseClient";

const useStore = create((set, get) => ({
  strategies: [],
  trades: [],
  journals: [],
  loading: false,

  // Load data from Supabase
  loadStrategies: async () => {
    set({ loading: true });
    const { data, error } = await supabase.from("strategies").select("*");
    if (!error) set({ strategies: data || [] });
    set({ loading: false });
  },

  loadTrades: async () => {
    set({ loading: true });
    const { data, error } = await supabase.from("trades").select("*");
    if (!error) set({ trades: data || [] });
    set({ loading: false });
  },

  fetchJournals: async () => {
    const currentUser = localStorage.getItem("trading-user");
    console.log("Fetching journals for user:", currentUser);

    const { data, error } = await supabase
      .from("journals")
      .select("*")
      .eq("username", currentUser)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching journals:", error);
      return;
    }

    console.log("Fetched journals:", data);
    set({ journals: data || [] });
  },

  // Add strategy
  addStrategy: async (strategy) => {
    const newStrategy = {
      name: strategy.name,
      description: strategy.description,
    };

    const { data, error } = await supabase
      .from("strategies")
      .insert([newStrategy])
      .select();

    if (!error && data) {
      set((state) => ({ strategies: [...state.strategies, data[0]] }));
    } else {
      console.error("Error adding strategy:", error);
    }
  },

  // Edit strategy
  editStrategy: async (strategyId, updatedStrategy) => {
    const { error } = await supabase
      .from("strategies")
      .update({
        name: updatedStrategy.name,
        description: updatedStrategy.description,
      })
      .eq("id", strategyId);

    if (!error) {
      set((state) => ({
        strategies: state.strategies.map((s) =>
          s.id === strategyId ? { ...s, ...updatedStrategy } : s
        ),
      }));
    } else {
      console.error("Error editing strategy:", error);
    }
  },

  // Archive strategy
  archiveStrategy: async (strategyId) => {
    const { error } = await supabase
      .from("strategies")
      .update({ archived: true })
      .eq("id", strategyId);

    if (!error) {
      set((state) => ({
        strategies: state.strategies.map((s) =>
          s.id === strategyId ? { ...s, archived: true } : s
        ),
      }));
    } else {
      console.error("Error archiving strategy:", error);
    }
  },

  // Add trade
  addTrade: async (trade) => {
    const newTrade = {
      strategy_id: trade.strategyId,
      outcome: trade.outcome,
      amount: trade.amount,
      notes: trade.notes,
    };

    const { data, error } = await supabase
      .from("trades")
      .insert([newTrade])
      .select();

    if (!error && data) {
      set((state) => ({ trades: [...state.trades, data[0]] }));
    } else {
      console.error("Error adding trade:", error);
    }
  },

  // Add journal
  addJournal: async (journal) => {
    const currentUser = localStorage.getItem("trading-user");
    if (!currentUser) {
      console.error("No user found");
      return;
    }

    const newJournal = {
      username: currentUser,
      date: journal.date,
      content: journal.content,
      mood: journal.mood,
      pnl: 0,
      created_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("journals")
      .insert([newJournal])
      .select();

    if (error) {
      console.error("Error adding journal:", error);
      return;
    }

    set((state) => ({
      journals: [data[0], ...state.journals],
    }));
  },

  // Initialize data
  initializeData: async () => {
    await Promise.all([
      get().loadStrategies(),
      get().loadTrades(),
      get().fetchJournals(),
    ]);
  },
}));

export default useStore;
