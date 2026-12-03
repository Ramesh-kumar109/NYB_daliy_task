import {useCreate} from 'react'
import CartItem from './Create_Api';

function Product() {

    const{addtocart}=useCreate(CartItem);

    const Product={
        id:1,
        name:"Laptop",
        Price:"50000"
    };
  return (
    <div>
        <h2>Product details:</h2>
        <h2>Laptop</h2>
        <h2>Price:$50000</h2>

        <button onClick={()=>{addtocart(Product)}}>Add to card</button>
    </div>
  )
}

export default Product