import React from 'react'
import { useGetCategoriesQuery } from './productsApi'
import './CategoryFilter.css'

interface CategoryFilterProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ 
  selectedCategory, 
  onCategoryChange 
}) => {
  const { data: categories, isLoading, error } = useGetCategoriesQuery()

  if (isLoading) {
    return (
      <div className="category-filter-loading">
        Loading categories...
      </div>
    )
  }

  if (error) {
    return (
      <div className="category-filter-error">
        Error loading categories
      </div>
    )
  }

  return (
    <div className="category-filter">
      <h3 className="category-filter-title">Categories</h3>
      <div className="category-list">
        <button
          className={`category-item ${selectedCategory === '' ? 'active' : ''}`}
          onClick={() => onCategoryChange('')}
        >
          All Products
        </button>
        {categories?.map((category  ) => {
          const slug = typeof category === 'string' 
            ? category 
            : (category as { slug?: string }).slug ?? ''
          const labelSource = typeof category === 'string'
            ? category
            : (category as { name?: string; slug?: string }).name ?? ((category as { slug?: string }).slug ?? '')
          const labelBase = (labelSource || '').replace(/-/g, ' ')
          const label = labelBase ? labelBase.charAt(0).toUpperCase() + labelBase.slice(1) : ''
          return (
            <button
              key={slug || String(label)}
              className={`category-item ${selectedCategory === slug ? 'active' : ''}`}
              onClick={() => onCategoryChange(slug)}
              disabled={!slug}
            >
              {label || '[Unknown]'}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryFilter