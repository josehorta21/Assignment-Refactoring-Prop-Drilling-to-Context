import { useState } from 'react';
import { UserProvider } from './UserContext';
import DashboardBefore from './components-before/Dashboard';
import DashboardAfter from './components-after/Dashboard';
import './App.css';

// Simulated user object for the "before" version (passed manually as a prop)
const mockUser = {
  name: 'Jose Horta',
  email: 'jose.horta@example.com',
  themePreference: 'light',
  role: 'Computer Science Student',
  joinedDate: '2024-09-01',
};

function App() {
  // Tab state to switch between Before and After views
  const [view, setView] = useState('after'); // 'before' | 'after' | 'side-by-side'

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🔧 Context Refactor</h1>
        <p className="app-subtitle">
          From Prop Drilling to React Context — see the same app refactored
        </p>

        <div className="tabs">
          <button
            className={`tab ${view === 'before' ? 'tab--active' : ''}`}
            onClick={() => setView('before')}
          >
            ❌ Before (Prop Drilling)
          </button>
          <button
            className={`tab ${view === 'after' ? 'tab--active' : ''}`}
            onClick={() => setView('after')}
          >
            ✅ After (Context API)
          </button>
          <button
            className={`tab ${view === 'side-by-side' ? 'tab--active' : ''}`}
            onClick={() => setView('side-by-side')}
          >
            📊 Side by Side
          </button>
        </div>
      </header>

      <main className="app-main">
        {/* ── BEFORE ── prop drilling — user is passed manually ── */}
        {(view === 'before' || view === 'side-by-side') && (
          <section className="version version--before">
            <div className="version-header">
              <h2 className="version-title">Before — Prop Drilling 😩</h2>
              <p className="version-description">
                The <code>user</code> prop is passed through every level: App → Dashboard
                → Sidebar → UserProfile, even though only UserProfile uses it.
              </p>
            </div>
            <DashboardBefore user={mockUser} />
          </section>
        )}

        {/* ── AFTER ── Context API — no prop drilling ── */}
        {(view === 'after' || view === 'side-by-side') && (
          <section className="version version--after">
            <div className="version-header">
              <h2 className="version-title">After — Context API 🚀</h2>
              <p className="version-description">
                Only UserProfile consumes the Context. Dashboard and Sidebar are
                completely decoupled from the user data.
              </p>
            </div>
            <UserProvider>
              <DashboardAfter />
            </UserProvider>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Refactored from prop drilling to React Context API · Built with Vite</p>
      </footer>
    </div>
  );
}

export default App;
