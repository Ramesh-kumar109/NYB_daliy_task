import React from 'react'

const Child=React.memo(function Child_cart({handleClick}) {
    console.log("child rendering");
  return (
    <div>
        <h2>Child_cart</h2>
        <button onClick={handleClick}>Add to cart</button>
    </div>
  )
}
);
export default Child;