import { useState, useMemo } from "react";

function Analytics({ trades, strategies }) {
  const [filters, setFilters] = useState({
    strategyId: "",
    timeframe: "all",
    startDate: "",
    endDate: "",
  });

  const filteredTrades = useMemo(() => {
    let filtered = trades.filter((trade) => trade.outcome);

    if (filters.strategyId) {
      filtered = filtered.filter(
        (trade) => trade.strategy_id === parseInt(filters.strategyId)
      );
    }

    if (filters.timeframe !== "all") {
      const now = new Date();
      let startDate = new Date();

      switch (filters.timeframe) {
        case "day":
          startDate.setDate(now.getDate() - 1);
          break;
        case "week":
          startDate.setDate(now.getDate() - 7);
          break;
        case "month":
          startDate.setMonth(now.getMonth() - 1);
          break;
        case "custom":
          if (filters.startDate) startDate = new Date(filters.startDate);
          if (filters.endDate) {
            const endDate = new Date(filters.endDate);
            filtered = filtered.filter((trade) => {
              const tradeDate = new Date(trade.created_at);
              return tradeDate >= startDate && tradeDate <= endDate;
            });
            return filtered;
          }
          break;
      }

      filtered = filtered.filter((trade) => {
        const tradeDate = new Date(trade.created_at);
        return tradeDate >= startDate;
      });
    }

    return filtered;
  }, [trades, filters]);

  const analytics = useMemo(() => {
    const totalTrades = filteredTrades.length;
    const wins = filteredTrades.filter(
      (trade) => trade.outcome === "win"
    ).length;
    const losses = filteredTrades.filter(
      (trade) => trade.outcome === "loss"
    ).length;
    const winRate =
      totalTrades > 0 ? ((wins / totalTrades) * 100).toFixed(2) : 0;

    const strategyStats = strategies
      .filter((s) => !s.archived)
      .map((strategy) => {
        const strategyTrades = filteredTrades.filter(
          (trade) => trade.strategy_id === strategy.id
        );
        const strategyWins = strategyTrades.filter(
          (trade) => trade.outcome === "win"
        ).length;
        const strategyTotal = strategyTrades.length;
        const strategyWinRate =
          strategyTotal > 0
            ? ((strategyWins / strategyTotal) * 100).toFixed(2)
            : 0;

        return {
          ...strategy,
          totalTrades: strategyTotal,
          wins: strategyWins,
          losses: strategyTotal - strategyWins,
          winRate: strategyWinRate,
        };
      });

    return {
      totalTrades,
      wins,
      losses,
      winRate,
      strategyStats,
    };
  }, [filteredTrades, strategies]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "0.5rem", // reduced from 1rem
          marginBottom: "0.5rem", // reduced from 1rem
          flexWrap: "wrap",
          alignItems: "flex-end",
        }}
      >
        <div className="form-group">
          <label>Strategy:</label>
          <select
            value={filters.strategyId}
            onChange={(e) =>
              setFilters({ ...filters, strategyId: e.target.value })
            }
          >
            <option value="">All Strategies</option>
            {strategies
              .filter((s) => !s.archived)
              .map((strategy) => (
                <option key={strategy.id} value={strategy.id}>
                  {strategy.name}
                </option>
              ))}
          </select>
        </div>
        <div className="form-group">
          <label>Timeframe:</label>
          <select
            value={filters.timeframe}
            onChange={(e) =>
              setFilters({ ...filters, timeframe: e.target.value })
            }
          >
            <option value="all">All Time</option>
            <option value="day">Last 24 Hours</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
      </div>

      {filters.timeframe === "custom" && (
        <div
          style={{
            display: "flex",
            gap: "0.5rem", // reduced from 1rem
            marginBottom: "0.5rem", // reduced from 1rem
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          <div className="form-group" style={{ maxWidth: "120px" }}>
            <label>Start:</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                setFilters({ ...filters, startDate: e.target.value })
              }
              style={{ fontSize: "0.8rem", padding: "0.3rem" }}
            />
          </div>
          <div className="form-group" style={{ maxWidth: "120px" }}>
            <label>End:</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                setFilters({ ...filters, endDate: e.target.value })
              }
              style={{ fontSize: "0.8rem", padding: "0.3rem" }}
            />
          </div>
        </div>
      )}

      <div className="stats">
        <div className="stat-card">
          <div className="stat-value">{analytics.totalTrades}</div>
          <div className="stat-label">Total Trades</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{analytics.wins}</div>
          <div className="stat-label">Wins</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{analytics.losses}</div>
          <div className="stat-label">Losses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{analytics.winRate}%</div>
          <div className="stat-label">Win Rate</div>
        </div>
      </div>

      <div className="card">
        <h3>Strategy Performance</h3>
        {analytics.strategyStats.length === 0 ? (
          <p>No strategies available.</p>
        ) : (
          <div>
            {analytics.strategyStats.map((strategy) => (
              <div
                key={strategy.id}
                style={{
                  background: "#16213e",
                  border: "1px solid #0e4749",
                  borderRadius: "12px",
                  padding: "1rem",
                  marginBottom: "1rem",
                  transition: "all 0.2s ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <h4
                    style={{ margin: 0, color: "#00d4aa", fontSize: "1.1rem" }}
                  >
                    {strategy.name}
                  </h4>
                  <div
                    style={{
                      background:
                        strategy.winRate >= 50 ? "#00ff88" : "#ff4757",
                      color: "#0f0f23",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "20px",
                      fontSize: "0.9rem",
                      fontWeight: "700",
                    }}
                  >
                    {strategy.winRate}%
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      background: "#1a1a2e",
                      padding: "0.1rem",
                      borderRadius: "8px",
                      textAlign: "center",
                      border: "1px solid #00d4aa",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: "700",
                        color: "#00d4aa",
                      }}
                    >
                      {strategy.totalTrades}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#ccc",
                        textTransform: "uppercase",
                      }}
                    >
                      Total
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#1a1a2e",
                      padding: "0.1rem",
                      borderRadius: "8px",
                      textAlign: "center",
                      border: "1px solid #00ff88",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: "700",
                        color: "#00ff88",
                      }}
                    >
                      {strategy.wins}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#ccc",
                        textTransform: "uppercase",
                      }}
                    >
                      Wins
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#1a1a2e",
                      padding: "0.1rem",
                      borderRadius: "8px",
                      textAlign: "center",
                      border: "1px solid #ff4757",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: "700",
                        color: "#ff4757",
                      }}
                    >
                      {strategy.losses}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#ccc",
                        textTransform: "uppercase",
                      }}
                    >
                      Losses
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;
