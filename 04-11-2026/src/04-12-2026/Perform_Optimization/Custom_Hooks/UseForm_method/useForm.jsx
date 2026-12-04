import {useState} from 'react'

function useForm(initialvalue) {
    const [data,setData]=useState(initialvalue);

    // handlechange form
    const handleChanges=(e)=>{
          const {name,value}=e.target;
          setData({
            ...data,[name]:value
          });
        }

        const handleSubmit=(e)=>{
            e.preventDefault();
            console.log("form Datas",data);

        }
  return {data,handleSubmit,handleChanges};
}

export default useForm;