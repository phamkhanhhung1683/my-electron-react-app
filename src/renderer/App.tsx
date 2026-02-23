import { MemoryRouter as Router, Routes, Route, Link } from 'react-router';
import './App.css'

function Home() {
  return (
    <div>
      <h1>/</h1>
      <Link to="/dashboard">
        <button>Link</button>
      </Link>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>/dashboard</h1>
      <Link to="/">
        <button>Link</button>
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App
