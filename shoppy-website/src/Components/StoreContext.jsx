import { useEffect, useState } from 'react'
import StoreContext from './store-context'

const readItems = (key) => {
  const savedItems = localStorage.getItem(key)
  if (!savedItems) return []

  try {
    const items = JSON.parse(savedItems)
    return Array.isArray(items) ? items : []
  } catch (error) {
    console.error(`Could not read saved ${key} items.`, error)
    localStorage.removeItem(key)
    return []
  }
}

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState(() => readItems('shoppy-cart'))
  const [wishlist, setWishlist] = useState(() => readItems('shoppy-wishlist'))

  useEffect(() => {
    localStorage.setItem('shoppy-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('shoppy-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const addToCart = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item._id === product._id)
      if (existing) {
        return items.map((item) => item._id === product._id
          ? { ...item, quantity: Number(item.quantity || 1) + 1 }
          : item)
      }

      return [...items, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((items) => items.filter((item) => item._id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    setCart((items) => items.map((item) => item._id === productId
      ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
      : item))
  }

  const addToWishlist = (product) => {
    setWishlist((items) => items.some((item) => item._id === product._id)
      ? items
      : [...items, product])
  }

  const removeFromWishlist = (productId) => {
    setWishlist((items) => items.filter((item) => item._id !== productId))
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <StoreContext.Provider value={{
      cart,
      wishlist,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      addToWishlist,
      removeFromWishlist
    }}>
      {children}
    </StoreContext.Provider>
  )
}
