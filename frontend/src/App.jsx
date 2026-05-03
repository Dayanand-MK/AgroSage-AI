import Dashboard from './components/Dashboard'

function App() {
  return (
    <div className="min-h-screen">
      <nav className="bg-sage-dark text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center">
          <h1 className="text-2xl font-bold tracking-wider">AgroSage AI</h1>
        </div>
      </nav>
      <main className="container mx-auto p-4 py-8">
        <Dashboard />
      </main>
    </div>
  )
}

export default App
