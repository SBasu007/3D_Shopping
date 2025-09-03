'use client'

import useCartStore from '../store/cartStore'

export default function CartButton() {
  const { toggleCart, getTotalItems } = useCartStore()
  const totalItems = getTotalItems()

  return (
    <button
      onClick={toggleCart}
      className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-2xl shadow-2xl hover:shadow-blue-500/25 hover:scale-110 transition-all duration-300 group border border-white/20"
    >
      <div className="relative flex items-center justify-center">
        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🛒</span>
        {totalItems > 0 && (
          <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs rounded-full h-7 w-7 flex items-center justify-center font-bold shadow-lg animate-bounce">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
      </div>
      
      {/* Hover effect */}
      <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </button>
  )
}
