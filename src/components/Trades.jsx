function Trades({ trades, strategies, onAddTrade }) {
  const handleWin = (strategyId) => {
    onAddTrade({
      strategyId,
      outcome: "win",
      amount: 0,
    });
  };

  const handleLoss = (strategyId) => {
    onAddTrade({
      strategyId,
      outcome: "loss",
      amount: 0,
    });
  };

  const getStrategyStats = (strategyId) => {
    const strategyTrades = trades.filter(
      (trade) => trade.strategy_id === strategyId
    );
    const wins = strategyTrades.filter(
      (trade) => trade.outcome === "win"
    ).length;
    const losses = strategyTrades.filter(
      (trade) => trade.outcome === "loss"
    ).length;
    const total = wins + losses;
    const winRate = total > 0 ? ((wins / total) * 100).toFixed(1) : 0;

    return { wins, losses, total, winRate };
  };

  return (
    <div>
      {strategies.length === 0 ? (
        <div className="card">
          <p>
            No strategies available. Add strategies first to start tracking
            trades.
          </p>
        </div>
      ) : (
        <div className="card">
          <h3>Strategy Performance</h3>
          <div className="strategy-list">
            {strategies
              .filter((s) => !s.archived)
              .map((strategy, index) => {
                const stats = getStrategyStats(strategy.id);
                return (
                  <div key={strategy.id} className="strategy-row">
                    <div className="strategy-info">
                      <h4
                        style={{
                          margin: 0,
                          marginBottom: "0.5rem",
                          color: "#00d4aa",
                        }}
                      >
                        {strategy.name}
                      </h4>
                      <div className="strategy-stats">
                        <span className="stat-item win">W: {stats.wins}</span>
                        <span className="stat-item loss">
                          L: {stats.losses}
                        </span>
                        <span className="stat-item rate">
                          Rate: {stats.winRate}%
                        </span>
                      </div>
                    </div>
                    <div className="strategy-actions">
                      <button
                        className="btn btn-success"
                        onClick={() => handleWin(strategy.id)}
                      >
                        WIN
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleLoss(strategy.id)}
                      >
                        LOSS
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Trades;
