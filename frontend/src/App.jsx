import { useState, useEffect } from 'react';
import './App.css';

const EXAMPLES = {
  search: { query: 'React hooks' },
  calculate: { expression: '2 + 3 * 4' },
  fetch: { url: 'https://example.com' },
  format: { text: 'Hello World', style: 'upper' },
};

function App() {
  const [tools, setTools] = useState([]);
  const [selected, setSelected] = useState('search');
  const [args, setArgs] = useState(JSON.stringify(EXAMPLES.search, null, 2));
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/tools').then((r) => r.json()).then(setTools).catch(() => []);
    fetch('/api/tools/history').then((r) => r.json()).then(setHistory).catch(() => []);
  }, []);

  useEffect(() => {
    if (EXAMPLES[selected]) setArgs(JSON.stringify(EXAMPLES[selected], null, 2));
  }, [selected]);

  const invoke = async () => {
    let parsed;
    try {
      parsed = JSON.parse(args);
    } catch {
      setResult({ success: false, error: 'Invalid JSON' });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/tools/invoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: selected, arguments: parsed }),
      });
      const data = await res.json();
      setResult(data);
      fetch('/api/tools/history').then((r) => r.json()).then(setHistory);
    } catch (e) {
      setResult({ success: false, error: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="icon">🔧</span>
          <div>
            <h1>Tool Registry</h1>
            <p>Agent tools · JSON schema · Function-calling style</p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="section">
          <h3>Select Tool</h3>
          <div className="tool-list">
            {tools.map((t) => (
              <button
                key={t.name}
                className={selected === t.name ? 'active' : ''}
                onClick={() => setSelected(t.name)}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Arguments (JSON)</h3>
          <textarea
            value={args}
            onChange={(e) => setArgs(e.target.value)}
            rows={6}
            spellCheck={false}
          />
          <button onClick={invoke} disabled={loading}>
            {loading ? 'Invoking...' : 'Invoke'}
          </button>
        </div>

        {result && (
          <div className={`result ${result.success ? 'success' : 'error'}`}>
            <h3>{result.success ? '✓ Result' : '✗ Error'}</h3>
            {result.error && <p className="error-msg">{result.error}</p>}
            {result.result != null && (
              <pre>{JSON.stringify(result.result, null, 2)}</pre>
            )}
          </div>
        )}

        <div className="section">
          <h3>History</h3>
          <div className="history">
            {history.slice(0, 8).map((h, i) => (
              <div key={i} className="history-item">
                <span className="name">{h.name}</span>
                <span className="args">{JSON.stringify(h.args)}</span>
                <span className="time">{new Date(h.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer">
        <span>Tool Registry · Agent Tools · 2035</span>
      </footer>
    </div>
  );
}

export default App;
