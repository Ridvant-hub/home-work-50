import { useState, useMemo, useRef } from 'react'
import ProductCard from './ProductCard'

/**
 * Компонент демонструє використання React.memo для оптимізації ререндерів.
 * React.memo запобігає ререндеру компонента, якщо його пропси не змінилися.
 * 
 * Тут також використовується useMemo для мемоізації відфільтрованого списку товарів.
 */
function ProductList() {
  const [products] = useState([
    { id: 1, name: 'Ноутбук', price: 25000, category: 'electronics' },
    { id: 2, name: 'Стільці', price: 3500, category: 'furniture' },
    { id: 3, name: 'Смартфон', price: 15000, category: 'electronics' },
    { id: 4, name: 'Стіл', price: 5000, category: 'furniture' },
    { id: 5, name: 'Планшет', price: 12000, category: 'electronics' },
    { id: 6, name: 'Диван', price: 15000, category: 'furniture' },
  ])

  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [renderCount, setRenderCount] = useState(0)
  const [showMemoInfo, setShowMemoInfo] = useState(true)

  const parentRenderCount = useRef(0)
  parentRenderCount.current += 1

  // Мемоізована функція для фільтрації та сортування товарів
  // Перераховується тільки при зміні categoryFilter, sortBy або products
  const filteredAndSortedProducts = useMemo(() => {
    console.log('🔄 Фільтрація та сортування товарів...')
    
    let filtered = products
    if (categoryFilter !== 'all') {
      filtered = products.filter(p => p.category === categoryFilter)
    }

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      } else if (sortBy === 'price') {
        return a.price - b.price
      }
      return 0
    })

    return sorted
  }, [products, categoryFilter, sortBy])

  // Лічильник ререндерів для демонстрації
  const handleForceRerender = () => {
    setRenderCount(prev => prev + 1)
  }

  return (
    <div className="demo-section">
      <h2>⚡ React.memo - Оптимізація ререндерів компонентів</h2>
      
      <div className="info-box">
        <p>
          <strong>Кількість рендерів ProductList:</strong> {parentRenderCount.current}
        </p>
        <p>
          Компоненти ProductCard обгорнуті в React.memo. Вони ререндеряться тільки
          якщо їх пропси (product) змінилися. Спробуйте змінити фільтр або сортування -
          ререндеряться тільки компоненти, чиї дані змінилися!
        </p>
      </div>

      <div className="controls">
        <div className="control-group">
          <label>
            Категорія:
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Всі</option>
              <option value="electronics">Електроніка</option>
              <option value="furniture">Меблі</option>
            </select>
          </label>
        </div>

        <div className="control-group">
          <label>
            Сортування:
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">За назвою</option>
              <option value="price">За ціною</option>
            </select>
          </label>
        </div>

        <div className="control-group">
          <button onClick={handleForceRerender}>
            🔄 Викликати ререндер (лічильник: {renderCount})
          </button>
        </div>
      </div>

      <div className="products-grid">
        {filteredAndSortedProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            showMemoInfo={showMemoInfo}
          />
        ))}
      </div>

      {filteredAndSortedProducts.length === 0 && (
        <p className="empty-state">Товари не знайдено</p>
      )}

      <div className="explanation">
        <h4>Як це працює:</h4>
        <ul>
          <li>
            <strong>React.memo</strong> обгортає компонент і порівнює його пропси
            перед ререндером
          </li>
          <li>
            Якщо пропси не змінилися (порівняння за значенням), компонент не ререндериться
          </li>
          <li>
            <strong>useMemo</strong> тут також використовується для мемоізації
            відфільтрованого та відсортованого списку
          </li>
          <li>
            При виклику "Викликати ререндер" батьківський компонент ререндериться,
            але ProductCard компоненти НЕ ререндеряться, бо їх пропси не змінилися
          </li>
        </ul>
        <p className="tip">
          💡 <strong>Порада:</strong> Відкрийте консоль та спробуйте змінити фільтр
          або сортування. Ви побачите, що ProductCard компоненти ререндеряться тільки
          коли змінюються їх дані.
        </p>
      </div>
    </div>
  )
}

export default ProductList

