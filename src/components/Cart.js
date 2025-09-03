'use client'

import { useState } from 'react'
import useCartStore from '../store/cartStore'

function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
      <div className="flex-1">
        <h4 className="font-semibold text-sm">{item.name}</h4>
        <p className="text-gray-600 text-xs">{item.price}</p>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-6 h-6 bg-gray-200 rounded-full text-sm hover:bg-gray-300"
        >
          −
        </button>
        
        <span className="min-w-[20px] text-center text-sm font-semibold">
          {item.quantity}
        </span>
        
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-6 h-6 bg-gray-200 rounded-full text-sm hover:bg-gray-300"
        >
          +
        </button>
        
        <button
          onClick={() => removeItem(item.id)}
          className="ml-2 text-red-500 hover:text-red-700 text-sm"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default function Cart() {
  const { 
    cartItems, 
    isCartOpen, 
    toggleCart, 
    clearCart, 
    getTotalItems, 
    getTotalPrice 
  } = useCartStore()

  const [showCheckout, setShowCheckout] = useState(false)

  if (!isCartOpen) return null

  const handleCheckout = () => {
    alert(`Order placed! Total: $${getTotalPrice().toFixed(2)}`)
    clearCart()
    setShowCheckout(false)
    toggleCart()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={toggleCart}>
      <div 
        className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg transform transition-transform"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b bg-blue-600 text-white">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">🛒 Shopping Cart</h2>
            <button 
              onClick={toggleCart}
              className="text-2xl hover:text-gray-200"
            >
              ×
            </button>
          </div>
          <p className="text-sm opacity-90">
            {getTotalItems()} items • ${getTotalPrice().toFixed(2)}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100vh - 140px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p className="text-4xl mb-4">🛒</p>
              <p>Your cart is empty</p>
              <p className="text-sm mt-2">Start shopping in the virtual store!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold">Total: ${getTotalPrice().toFixed(2)}</span>
              <button
                onClick={clearCart}
                className="text-red-500 text-sm hover:underline"
              >
                Clear Cart
              </button>
            </div>
            
            <button
              onClick={handleCheckout}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              🛍️ Checkout ({getTotalItems()} items)
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
