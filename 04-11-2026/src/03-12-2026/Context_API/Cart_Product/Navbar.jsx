import {useContext} from 'react'
import CartItem from './Create_Api';

function Navbar() {
    const {cart}=useContext(CartItem);
  return (
    <div>
        <h2>Navbar</h2>
        <h2>shopping Application...</h2>
        <h3>cart coount:{cart.length}</h3>
    </div>
  )
}

export default Navbar;