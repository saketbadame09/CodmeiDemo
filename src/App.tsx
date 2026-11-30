import { Link, Route, Routes } from 'react-router-dom';

import { ResultsPage } from './pages/ResultsPage/ResultsPage';

export function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 18 }}>CodmeiDemo</h1>
        <nav>
          <Link to="/results">Results</Link>
        </nav>
      </header>

      <main style={{ marginTop: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </main>
    </div>
  );
}

function Home() {
  return (
    <div>
      <p>Go to the results page to try advanced filters.</p>
      <p>
        <Link to="/results?propertyType=hotel&amenities=wifi,breakfast">Example link</Link>
      </p>
    </div>
  );
}
