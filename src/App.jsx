import { useState } from 'react'
import ExpensiveCalculation from './components/ExpensiveCalculation'
import TodoList from './components/TodoList'
import ProductList from './components/ProductList'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('memo')

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧠 Демонстрація мемоізації в React</h1>
        <p>
          Цей додаток демонструє використання <code>useMemo</code>, <code>useCallback</code> та <code>React.memo</code>
          для оптимізації продуктивності React-компонентів.
        </p>
      </header>

      <nav className="tabs">
        <button
          className={activeTab === 'memo' ? 'active' : ''}
          onClick={() => setActiveTab('memo')}
        >
          <span className="tab-icon">📊</span>
          <span>useMemo</span>
        </button>
        <button
          className={activeTab === 'callback' ? 'active' : ''}
          onClick={() => setActiveTab('callback')}
        >
          <span className="tab-icon">🔄</span>
          <span>useCallback</span>
        </button>
        <button
          className={activeTab === 'react-memo' ? 'active' : ''}
          onClick={() => setActiveTab('react-memo')}
        >
          <span className="tab-icon">⚡</span>
          <span>React.memo</span>
        </button>
      </nav>

      <main className="content">
        {activeTab === 'memo' && <ExpensiveCalculation />}
        {activeTab === 'callback' && <TodoList />}
        {activeTab === 'react-memo' && <ProductList />}
      </main>

      <footer className="app-footer">
        <p>
          Перемикайте між вкладками, щоб побачити різні техніки мемоізації у дії.
          Відкрийте DevTools (F12) і перевірте консоль, щоб побачити, скільки разів компоненти ререндеряться.
        </p>
      </footer>
    </div>
  )
}

export default App

