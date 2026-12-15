import React from 'react'
import { useParams } from 'react-router';

function Maintain_display() {
    const {id}=useParams();

  return (
    <div>
        <h2>maintain_display</h2>
        <h2>Product ID:{id}</h2>    
    </div>
  )
}

export default Maintain_display;