import React,{useState,useEffect} from 'react'

function useFetch_API(url) {
    const [data,setData]=useState([]);
    const[Loading,setLoading]=useState(true);

    useEffect(()=>{
        fetch(url)
        .then((response)=>response.json())
        .then((result)=>setData(result))
        .catch((error)=>console.log(error.message))
        .finally(()=>setLoading(false));
    },[url]);
  return { data,Loading};
}

export default useFetch_API;
