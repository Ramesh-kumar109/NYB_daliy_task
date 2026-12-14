import {useState,useMemo} from 'react'

const Product_Data = [
  {id:1,name:"Ps2",Price:7000},
  {id:2,name:"Ps3",Price:20000},
  {id:3, name:"Ps4", Price:50000},
  {id:4,name:"Ps5" ,Price:80000}
];

function Products() {
    const [price,setPrice]=useState(100000);
  // syntax
    //    variable variablename=useMemo(()=>{

    //    },[]);
    
    const filter_Product=useMemo(()=>{
    return Product_Data.filter((product)=>{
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

export default Products;



