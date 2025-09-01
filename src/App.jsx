import FruitList from './components/FruitList'

export default function App() {
  return (
    <main className="app">
      <h1>Fruit List</h1>
      <p className="tagline">Rendered using <code>React.Fragment</code> with unique keys.</p>
      <FruitList />
      <footer className="footer"><small>Built with Vite + React</small></footer>
    </main>
  )
}
