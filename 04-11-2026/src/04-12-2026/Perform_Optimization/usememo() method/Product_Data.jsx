import {useState,useMemo} from 'react'

const Products = [
  {id:1,name:"Mac-book Laptop",Price:100000},
  {id:2,name:"andriod-mobile",Price:30000},
  {id:3, name:"LG-TV", Price:55000},
  {id:4,name:"keyboard" ,Price:10000},
  {id:5,name:"mouse",Price:500}
];

function Product_Data() {
    const [price,setPrice]=useState(100000);
  // syntax
    //    variable variablename=useMemo(()=>{

    //    },[]);
    
    const filter_Product=useMemo(()=>{
    return Products.filter((product)=>{
      return product.Price<=price;
        });
    },[price]);
  return (
    <div>
        <h2>Product_Data</h2>
        <input 
        type="number"
        value={price}
        onChange={(e)=>setPrice(Number(e.target.value))}
         />

         {filter_Product.map((product)=>(
           <div key={product.id}>
           <p> {product.name}- ${product.Price}</p>
           </div>
         ))}
    </div>
  )
}

export default Product_Data