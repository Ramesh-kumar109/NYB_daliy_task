import { useParams } from 'react-router';

function Product() {
    const {id}=useParams();
  return (
    <div>
        <h2>Product</h2>
        <h2>Product:{id}</h2>
    </div>
  );
}

export default Product;