import { useState, useCallback, useRef } from 'react'
import TodoItem from './TodoItem'

/**
 * Компонент демонструє використання useCallback для мемоізації колбек-функцій.
 * useCallback запам'ятовує функцію між рендерами, запобігаючи непотрібним
 * ререндерам дочірніх компонентів.
 */
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Вивчити useCallback', completed: false },
    { id: 2, text: 'Вивчити useMemo', completed: true },
    { id: 3, text: 'Вивчити React.memo', completed: false },
  ])
  const [filter, setFilter] = useState('all')
  const [useCallbackEnabled, setUseCallbackEnabled] = useState(true)
  const renderCount = useRef(0)

  renderCount.current += 1

  // Колбек БЕЗ useCallback - створюється нова функція при кожному рендері
  const toggleTodoWithoutCallback = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Колбек З useCallback - функція мемоізується
  // Залежності: [todos] - функція перестворюється тільки при зміні списку todos
  const toggleTodoWithCallback = useCallback((id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, []) // Використовуємо функціональне оновлення стану, тому залежностей немає

  // Колбек для видалення todo
  const deleteTodo = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }, [])

  // Колбек для додавання нового todo
  const addTodo = useCallback((text) => {
    setTodos(prevTodos => [
      ...prevTodos,
      { id: Date.now(), text, completed: false }
    ])
  }, [])

  // Фільтрація todos
  const filteredTodos = filter === 'all'
    ? todos
    : filter === 'active'
    ? todos.filter(todo => !todo.completed)
    : todos.filter(todo => todo.completed)

  return (
    <div className="demo-section">
      <h2>🔄 useCallback - Мемоізація колбек-функцій</h2>
      
      <div className="info-box">
        <p>
          <strong>Кількість рендерів TodoList:</strong> {renderCount.current}
        </p>
        <p>
          Кожна зміна стану викликає ререндер батьківського компонента.
          Без useCallback дочірні компоненти отримують нові посилання на функції
          і теж ререндеряться.
        </p>
      </div>

      <div className="controls">
        <div className="control-group">
          <label>
            Фільтр:
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">Всі</option>
              <option value="active">Активні</option>
              <option value="completed">Виконані</option>
            </select>
          </label>
        </div>

        <div className="control-group">
          <button
            onClick={() => {
              const text = prompt('Введіть текст нового завдання:')
              if (text) addTodo(text)
            }}
          >
            ➕ Додати завдання
          </button>
        </div>
      </div>

      <div className="todos-container">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={useCallbackEnabled ? toggleTodoWithCallback : toggleTodoWithoutCallback}
            onDelete={deleteTodo}
            useCallbackEnabled={useCallbackEnabled}
          />
        ))}
      </div>

      {filteredTodos.length === 0 && (
        <p className="empty-state">Немає завдань для відображення</p>
      )}

      <div className="explanation">
        <h4>Як це працює:</h4>
        <ul>
          <li>
            <strong>useCallback</strong> запам'ятовує функцію між рендерами
          </li>
          <li>
            Якщо залежності не змінилися, повертається та сама функція
          </li>
          <li>
            Дочірні компоненти (особливо обгорнуті в React.memo) отримують
            стабільне посилання на функцію і не ререндеряться непотрібно
          </li>
          <li>
            Без useCallback створюється нова функція при кожному рендері,
            що викликає ререндер дочірніх компонентів
          </li>
        </ul>
        <p className="tip">
          💡 <strong>Порада:</strong> Перевірте консоль браузера - компонент TodoItem
          виводить повідомлення кожного разу, коли він ререндериться.
        </p>
      </div>
    </div>
  )
}

export default TodoList

