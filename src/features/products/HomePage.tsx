import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetProductsQuery } from './productsApi'
import ProductGrid from './ProductGrid'
import CategoryFilter from './CategoryFilter'
import Pagination from './Pagination'
import CartIcon from '../cart/CartIcon'
import { useAppDispatch } from '../../store/hooks'
import { logout } from '../auth/authSlice'
import './HomePage.css'

const ITEMS_PER_PAGE = 12

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [currentPage, setCurrentPage] = useState<number>(1)

  const skip = (currentPage - 1) * ITEMS_PER_PAGE

  const {
    data: productsData,
    isLoading,
    error,
    refetch
  } = useGetProductsQuery({
    limit: ITEMS_PER_PAGE,
    skip,
    category: selectedCategory || undefined,
  })

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPages = productsData 
    ? Math.ceil(productsData.total / ITEMS_PER_PAGE)
    : 0

  const handleRefresh = () => {
    refetch()
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <div className="home-header-content">
          <div className="home-header-text">
            <h1 className="home-title">Product Catalog</h1>
            <p className="home-subtitle">
              Discover amazing products from our extensive collection
            </p>
          </div>
          <div className="home-header-actions">
            <CartIcon />
            <button 
              className="logout-button"
              onClick={() => {
                dispatch(logout())
                navigate('/login')
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="home-content">
        <aside className="home-sidebar">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </aside>

        <main className="home-main">
          <div className="products-header">
            <div className="products-info">
              <h2 className="products-title">
                {selectedCategory 
                  ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`
                  : 'All Products'
                }
              </h2>
              {productsData && (
                <p className="products-count">
                  Showing {productsData.products.length} of {productsData.total} products
                </p>
              )}
            </div>
            <button 
              className="refresh-button"
              onClick={handleRefresh}
              disabled={isLoading}
            >
              🔄 Refresh
            </button>
          </div>

          <ProductGrid
            products={productsData?.products || []}
            loading={isLoading}
            error={error ? 'Failed to load products' : undefined}
          />

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default HomePage