import React, {useState,useEffect} from "react";

export default function ProductList() {
    const [data, setData] = useState([]);
     const [loading, setLoading] = useState(true);
   useEffect(()=> {

    fetch('https://fakestoreapi.com/products')
    .then((response)=> response.json())
    .then((json)=>{
        setData(json);
        setLoading(false);
    })
    .catch((error)=> console.error('error fetching data', error));
   }, []);

   if(loading) return <p>loading..</p>

   const buttonStyle={
    backgroundColor:'green',
    fontSize:'20px',
    border:'none',
    marginTop:'20px',
    marginBottom:'20px'
   }

   
   return(
    <>

       {data.map(item => (
        <div key={item.id}>
            <img src={item.image} alt={item.title}/>
            <h2>Name: {item.title}</h2>
            <p>Price : ${item.price} </p>
             <p>Description : {item.description}</p>
             <button style={buttonStyle} >Add To Cart</button>
        </div>
       ))} 
    </>
   )

}
