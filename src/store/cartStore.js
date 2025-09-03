// src/store/cartStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      // State
      cartItems: [],
      isCartOpen: false,
      
      // Actions
      addItem: (product) => {
        const existingItem = get().cartItems.find(item => item.id === product.id)
        
        if (existingItem) {
          // If item exists, increase quantity
          set((state) => ({
            cartItems: state.cartItems.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }))
        } else {
          // If item doesn't exist, add it with quantity 1
          set((state) => ({
            cartItems: [...state.cartItems, { ...product, quantity: 1 }]
          }))
        }
      },

      removeItem: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.filter(item => item.id !== productId)
        }))
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        
        set((state) => ({
          cartItems: state.cartItems.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        }))
      },

      clearCart: () => {
        set({ cartItems: [] })
      },

      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen }))
      },

      // Computed values
      getTotalItems: () => {
        return get().cartItems.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().cartItems.reduce((total, item) => {
          const price = parseFloat(item.price.replace('$', ''))
          return total + (price * item.quantity)
        }, 0)
      }
    }),
    {
      name: 'virtual-shopping-cart', // localStorage key
      // Only persist cartItems, not UI state like isCartOpen
      partialize: (state) => ({ cartItems: state.cartItems })
    }
  )
)

export default useCartStore
