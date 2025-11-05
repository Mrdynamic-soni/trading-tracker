import { useState, useEffect } from "react";
import { FiTarget, FiTrendingUp, FiBarChart, FiBookOpen } from "react-icons/fi";
import useStore from "../store/useStore";
import Strategies from "./Strategies";
import Trades from "./Trades";
import Analytics from "./Analytics";
import Journal from "./Journal";

const NAVIGATION_ITEMS = [
  {
    id: "strategies",
    label: "Strategies",
    icon: FiTarget,
    component: Strategies,
  },
  { id: "trades", label: "Trades", icon: FiTrendingUp, component: Trades },
  {
    id: "analytics",
    label: "Analytics",
    icon: FiBarChart,
    component: Analytics,
  },
  { id: "journal", label: "Journal", icon: FiBookOpen, component: Journal },
];

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("strategies");
  const { strategies, trades, addStrategy, addTrade, initializeData } =
    useStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const renderContent = () => {
    const activeItem = NAVIGATION_ITEMS.find((item) => item.id === activeTab);
    if (!activeItem) return null;

    const Component = activeItem.component;
    const props = {
      strategies,
      trades,
      onAddStrategy: addStrategy,
      onAddTrade: addTrade,
    };

    // Debug logging
    console.log("Active tab:", activeTab);
    console.log("Active component:", Component.name);

    return <Component {...props} />;
  };

  return (
    <div className="dashboard">
      {/* Desktop Sidebar */}
      <div className="desktop-sidebar">
        <h2 className="sidebar-title">Trading Tracker</h2>
        <div className="nav-items">
          {NAVIGATION_ITEMS.map(({ id, label, icon: Icon }) => (
            <div
              key={id}
              className={`nav-item ${activeTab === id ? "active" : ""}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-nav">
        {NAVIGATION_ITEMS.map(({ id, label, icon: Icon }) => (
          <div
            key={id}
            className={`mobile-nav-item ${activeTab === id ? "active" : ""}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon className="mobile-nav-icon" />
            <span className="mobile-nav-label">{label}</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        {activeTab === "journal" ? (
          <div>
            <Journal />
          </div>
        ) : (
          renderContent()
        )}
      </div>
    </div>
  );
}

export default Dashboard;
