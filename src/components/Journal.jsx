import { useState, useMemo } from "react";
import useStore from "../store/useStore";

function Journal() {
  const { journals, addJournal, trades } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [dateFilter, setDateFilter] = useState("today");
  const selectedDate = new Date().toISOString().split("T")[0];
  const [formData, setFormData] = useState({
    content: "",
    mood: "neutral",
  });

  const currentUser = localStorage.getItem("trading-user");

  const calculateDayPnL = (date) => {
    const dayTrades = trades.filter((trade) => {
      const tradeDate = new Date(trade.created_at).toISOString().split("T")[0];
      return tradeDate === date;
    });

    return dayTrades.reduce((total, trade) => {
      if (trade.outcome === "win") {
        return total + (trade.amount || 0);
      } else if (trade.outcome === "loss") {
        return total - (trade.amount || 0);
      }
      return total;
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dayPnL = calculateDayPnL(selectedDate);
    addJournal({
      ...formData,
      date: selectedDate,
      pnl: dayPnL,
    });
    setFormData({ content: "", mood: "neutral" });
    setShowForm(false);
  };

  const getFilteredJournals = () => {
    const currentUser = localStorage.getItem("trading-user");
    let targetDate = selectedDate;

    if (dateFilter === "yesterday") {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      targetDate = yesterday.toISOString().split("T")[0];
    } else if (dateFilter === "week") {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return journals.filter((journal) => {
        const journalDate = new Date(journal.date);
        return journalDate >= weekAgo && journal.user === currentUser;
      });
    } else if (dateFilter === "month") {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return journals.filter((journal) => {
        const journalDate = new Date(journal.date);
        return journalDate >= monthAgo && journal.user === currentUser;
      });
    }

    return journals.filter(
      (journal) => journal.date === targetDate && journal.user === currentUser
    );
  };

  const filteredJournals = getFilteredJournals();

  return (
    <div>
      <div className="header">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="filter-select"
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
          </select>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "Add Entry"}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Journal Entry</h3>
              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Trading Notes:</label>
                <textarea
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  rows="6"
                  placeholder="What happened today? Market observations, lessons learned..."
                  required
                />
              </div>
              <div className="form-group">
                <label>Mood:</label>
                <select
                  value={formData.mood}
                  onChange={(e) =>
                    setFormData({ ...formData, mood: e.target.value })
                  }
                >
                  <option value="great">😄 Great</option>
                  <option value="good">😊 Good</option>
                  <option value="neutral">😐 Neutral</option>
                  <option value="bad">😞 Bad</option>
                  <option value="terrible">😡 Terrible</option>
                </select>
              </div>
              <div className="pnl-info">
                <p>
                  <strong>P&L for today:</strong> $
                  {calculateDayPnL(selectedDate).toFixed(2)}
                  <br />
                  <small>Calculated from your trades</small>
                </p>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div>
        {filteredJournals.length === 0 ? (
          <div className="card">
            <p>
              No journal entries for {selectedDate}. Click "Add Entry" to start
              writing.
            </p>
          </div>
        ) : (
          filteredJournals.map((journal) => (
            <div key={journal.id} className="journal-entry">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1.5rem",
                }}
              >
                <h4
                  style={{ margin: 0, fontSize: "1.2rem", fontWeight: "700" }}
                >
                  {new Date(journal.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </h4>
                <div
                  style={{ display: "flex", gap: "1rem", alignItems: "center" }}
                >
                  <div className="mood-indicator">
                    <span>
                      {journal.mood === "great"
                        ? "😄"
                        : journal.mood === "good"
                        ? "😊"
                        : journal.mood === "neutral"
                        ? "😐"
                        : journal.mood === "bad"
                        ? "😞"
                        : "😡"}
                    </span>
                    <span style={{ textTransform: "capitalize" }}>
                      {journal.mood}
                    </span>
                  </div>
                  <span
                    className={`pnl-badge ${
                      journal.pnl >= 0 ? "pnl-positive" : "pnl-negative"
                    }`}
                  >
                    {journal.pnl >= 0 ? "+" : ""}${journal.pnl}
                  </span>
                </div>
              </div>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.7",
                  fontSize: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                {journal.content}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <span>By {journal.user}</span>
                <span>{new Date(journal.created_at).toLocaleString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Journal;
