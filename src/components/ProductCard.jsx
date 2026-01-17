import { memo, useRef, useEffect } from 'react'

/**
 * Компонент ProductCard обгорнутий в React.memo.
 * Це означає, що компонент ререндериться тільки якщо змінилися його пропси.
 * 
 * React.memo виконує поверхневе порівняння (shallow comparison) пропсів.
 * Для об'єктів та масивів можна надати власну функцію порівняння.
 */
const ProductCard = memo(({ product, showMemoInfo }) => {
  const renderCount = useRef(0)
  renderCount.current += 1

  // Логування ререндерів для демонстрації
  useEffect(() => {
    if (renderCount.current > 1) {
      console.log(`🟢 ProductCard "${product.name}" ререндерився ${renderCount.current} раз(ів)`)
    }
  })

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.name}</h3>
        {showMemoInfo && (
          <span className="render-badge">
            Рендерів: {renderCount.current}
          </span>
        )}
      </div>
      <div className="product-body">
        <p className="product-price">{product.price.toLocaleString()} ₴</p>
        <p className="product-category">
          Категорія: {product.category === 'electronics' ? 'Електроніка' : 'Меблі'}
        </p>
      </div>
    </div>
  )
}, (prevProps, nextProps) => {
  // Власна функція порівняння (опціонально)
  // Повертає true, якщо пропси рівні (ререндер НЕ потрібен)
  // Повертає false, якщо пропси відрізняються (ререндер потрібен)
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.product.name === nextProps.product.name &&
    prevProps.product.price === nextProps.product.price &&
    prevProps.product.category === nextProps.product.category &&
    prevProps.showMemoInfo === nextProps.showMemoInfo
  )
})

ProductCard.displayName = 'ProductCard'

export default ProductCard

