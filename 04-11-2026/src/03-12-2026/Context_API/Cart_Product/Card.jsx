import { useContext } from 'react'
import { CartContext } from './Cart_Provider'

function Card() {

    const { cart } = useContext(CartContext);

    return (
        <div>
            <h2>My Cart</h2>

            {cart.map((item) => (
                <p key={item.id}>
                    {item.name} - ₹{item.Price}
                </p>
            ))}

        </div>
    )
}

export default Card;