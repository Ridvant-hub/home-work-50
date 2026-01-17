import { memo, useRef, useEffect } from 'react'

/**
 * Компонент TodoItem обгорнутий в React.memo для запобігання непотрібним ререндерам.
 * React.memo порівнює пропси і ререндерить компонент тільки якщо вони змінилися.
 * 
 * Для правильної роботи з React.memo колбеки повинні бути мемоізовані
 * через useCallback у батьківському компоненті.
 */
const TodoItem = memo(({ todo, onToggle, onDelete, useCallbackEnabled }) => {
  const renderCount = useRef(0)

  renderCount.current += 1

  // Логування ререндерів для демонстрації
  useEffect(() => {
    if (renderCount.current > 1) {
      console.log(
        `🟡 TodoItem "${todo.text}" ререндерився ${renderCount.current} раз(ів)${
          useCallbackEnabled ? ' (useCallback увімкнено)' : ' (useCallback вимкнено)'
        }`
      )
    }
  })

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-text">{todo.text}</span>
      </div>
      <div className="todo-actions">
        <span className="render-count">
          Рендерів: {renderCount.current}
        </span>
        <button onClick={() => onDelete(todo.id)} className="delete-btn">
          🗑️
        </button>
      </div>
    </div>
  )
})

TodoItem.displayName = 'TodoItem'

export default TodoItem

