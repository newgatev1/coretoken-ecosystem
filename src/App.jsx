import { Analytics } from '@vercel/analytics/react'
import './App.css'

function App() {
  return (
    <>
      <div className="app">
        <header>
          <h1>COREToken Ecosystem</h1>
          <p>WorldCore — Virtual 3D Gallery</p>
        </header>
        <main>
          <section className="hero">
            <h2>Welcome to the COREToken Ecosystem</h2>
            <p>Explore a modern virtual 3D digital art and NFT gallery.</p>
          </section>
          <section className="info">
            <h3>About COREToken (CT)</h3>
            <ul>
              <li><strong>Blockchain:</strong> Ethereum</li>
              <li><strong>Token Standard:</strong> ERC-20</li>
              <li><strong>Maximum Supply:</strong> 100,000,000 CT</li>
              <li><strong>Decimals:</strong> 18</li>
            </ul>
          </section>
          <section className="ecosystem">
            <h3>Planned Ecosystem</h3>
            <ul>
              <li>Digital payments</li>
              <li>Membership and rewards</li>
              <li>NFT marketplace</li>
              <li>Community governance</li>
            </ul>
          </section>
          <footer>
            <p>Development Network: Ethereum Sepolia</p>
            <p>Status: Under development. Not deployed.</p>
          </footer>
        </main>
      </div>
      <Analytics />
    </>
  )
}

export default App
