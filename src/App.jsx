import Header from './components/Header'

function App() {
  return (
    <div style={{ fontFamily: 'Arial' }}>
      <Header title="Remote 2 App Header" />
      <div style={{ padding: '40px' }}>
        <h1>Remote 2 App (Standalone)</h1>
        <p>This is the standalone version of Remote 2. It exposes the Header component shown above.</p>
      </div>
    </div>
  )
}

export default App
