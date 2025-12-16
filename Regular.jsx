import React, { useEffect, useState } from 'react'
import axios from "axios"
const Regular = () => {
    const[post,setPost]=useState([])
    const [isloading,setIsloading]=useState(true)
    const[error,setError]=useState('')


    const fetchh = async ()=>{
        try{
            const res=await axios.get("http://localhost:3000/post")
            setPost(res.data)
        }catch(error){
            setError(error)
        }finally{
            setIsloading(false)
        }
    }
  useEffect(()=>{
    fetchh()
  },[])
  if(isloading){
    return (<p> is loading</p>)
  }

  if(error){
    return<>{error.message}</>
  }
  return (
    <div>
        <ul className='post'>
            {
            post && post.map((post,index)=>(
                <li key={index}>{post.title}</li>
            ))
            }
        </ul>
    </div>
  )
}

export default Regular