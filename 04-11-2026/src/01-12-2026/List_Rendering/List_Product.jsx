function List_Product() {
    const Product=[
        {id:1,name:"Laptop",Price:50000},
        {id:2,name:"Mobile",Price:20000},
        {id:3,name:"Tablet",Price:30000},
        {id:4,name:"Headphone",Price:5000}
    ];
  return (
    <div>
        <h2>List_Product</h2>
        {Product.map((Product,index)=>(
            <div key={Product.id}>
                <h2>{index+1}.{Product.name}-{Product.Price}</h2>

            </div>
        ))}
    </div>

  )
}

export default List_Product;