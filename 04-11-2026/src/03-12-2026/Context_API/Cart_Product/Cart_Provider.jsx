import { createContext, useState } from 'react'

export const CartContext = createContext(null)

function Cart_Provider({ children }) {
  const [cart, setCart] = useState([])
  const addtoCart = (product) => {
    setCart((prev) => [...prev, product])
  }

  return (
    <CartContext.Provider value={{ cart, addtoCart }}>
      {children}
    </CartContext.Provider>
  )
}

export default Cart_Provider;