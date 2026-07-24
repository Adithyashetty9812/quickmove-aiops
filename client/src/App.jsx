import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          🚚 QuickMove AI Operations Dashboard
        </h1>

        <p className="subtitle">
          Monitor relocations, identify operational risks, and coordinate
          vendors from one centralized dashboard.
        </p>
      </header>

      <Dashboard />

      <footer className="footer">
        <p>
          Built by <strong>Adithya Shetty</strong> | AI Ops Engineer Hiring
          Assignment
        </p>
      </footer>
    </div>
  );
}

export default App;