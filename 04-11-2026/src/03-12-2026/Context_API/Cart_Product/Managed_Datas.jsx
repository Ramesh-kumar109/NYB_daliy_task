import Cart_Provider from './Cart_Provider'
import Navbar from './Navbar'
import Product from './Product'
import Card from './Card'

function Managed_Datas() {
  return (
    <div>
        <h2>ManagedData</h2>
        <Cart_Provider >
        <Navbar/>
        <Product/>
        <Card/>
        </Cart_Provider>


    </div>
  )
}

export default Managed_Datas;