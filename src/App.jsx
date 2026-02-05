import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

function Home() {
  return <h1>Home Page</h1>
}

function About() {
  return <h1>About Page</h1>
}

function Contact() {
  return <h1>Contact Page</h1>
}

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <div className="center">
        <header className="site-header">
          <h1 className="site-title">My Site</h1>
          <nav className="nav" aria-label="Main navigation">
            <Link className="nav-link" to="/">Home</Link>
            <span className="sep">|</span>
            <Link className="nav-link" to="/about">About</Link>
            <span className="sep">|</span>
            <Link className="nav-link" to="/contact">Contact</Link>
          </nav>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
