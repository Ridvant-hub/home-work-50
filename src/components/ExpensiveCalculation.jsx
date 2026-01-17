import { useState, useMemo } from 'react'

/**
 * Компонент демонструє використання useMemo для мемоізації складних обчислень.
 * useMemo запам'ятовує результат обчислення та перераховує його тільки тоді,
 * коли змінюються залежності.
 */
function ExpensiveCalculation() {
  const [number, setNumber] = useState(1000)
  const [counter, setCounter] = useState(0)
  const [useMemoEnabled, setUseMemoEnabled] = useState(true)

  // Складне обчислення, що симулює важку операцію
  const expensiveOperation = (n) => {
    console.log('🔴 Виконується складне обчислення...', { n, counter })
    let result = 0
    for (let i = 0; i < n; i++) {
      result += i
    }
    return result
  }

  // Мемоізоване обчислення: результат зберігається та перераховується
  // тільки коли змінюється `number`
  const memoizedResult = useMemo(
    () => expensiveOperation(number),
    [number] // Залежності: перерахунок тільки при зміні number
  )

  // НЕ мемоізоване обчислення: виконується при кожному рендері
  const nonMemoizedResult = expensiveOperation(number)

  return (
    <div className="demo-section">
      <h2>📊 useMemo - Мемоізація обчислюваних даних</h2>
      
      <div className="controls">
        <div className="control-group">
          <label>
            Число для обчислення:
            <input
              type="number"
              value={number}
              onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
              min="1"
              max="10000"
            />
          </label>
        </div>

        <div className="control-group">
          <label>
            Лічильник (для демонстрації ререндерів):
            <button onClick={() => setCounter(counter + 1)}>
              Збільшити: {counter}
            </button>
          </label>
        </div>

        <div className="control-group">
          <label>
            <input
              type="checkbox"
              checked={useMemoEnabled}
              onChange={(e) => setUseMemoEnabled(e.target.checked)}
            />
            Використовувати useMemo
          </label>
        </div>
      </div>

      <div className="results">
        <div className="result-box memoized">
          <h3>✅ З useMemo (мемоізовано)</h3>
          <p className="result-value">{memoizedResult.toLocaleString()}</p>
          <p className="result-description">
            Результат мемоізується і перераховується тільки при зміні числа.
            Змініть лічильник - обчислення не виконуватиметься!
          </p>
        </div>

        <div className="result-box non-memoized">
          <h3>❌ Без useMemo (не мемоізовано)</h3>
          <p className="result-value">{nonMemoizedResult.toLocaleString()}</p>
          <p className="result-description">
            Результат перераховується при кожному рендері, навіть коли число не змінилося.
            Перевірте консоль - обчислення виконується кожного разу!
          </p>
        </div>
      </div>

      <div className="explanation">
        <h4>Як це працює:</h4>
        <ul>
          <li>
            <strong>useMemo</strong> запам'ятовує результат функції між рендерами
          </li>
          <li>
            Якщо <code>number</code> не змінився, використовується кешований результат
          </li>
          <li>
            При зміні <code>counter</code> (що викликає ререндер) мемоізоване обчислення
            не виконується знову
          </li>
          <li>
            Без мемоізації обчислення виконується при кожному ререндері,
            навіть якщо вхідні дані не змінилися
          </li>
        </ul>
        <p className="tip">
          💡 <strong>Порада:</strong> Відкрийте консоль браузера (F12) та змініть лічильник.
          Ви побачите, що мемоізоване обчислення не виконується повторно.
        </p>
      </div>
    </div>
  )
}

export default ExpensiveCalculation

