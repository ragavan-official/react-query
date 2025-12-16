import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

const fetchpost=()=>{
    return axios.get("http://localhost:3000/post").then((res)=>res.data)
}
const Reactqueryfetch = () => {
    const {data,isLoading,error}=useQuery({
        queryKey:["post"],
        queryFn:()=>fetchpost(),
       // staleTime:5000
       //refetchInterval:1000,
      // refetchIntervalInBackground:true,
    })
    if (isLoading){
        return (<p>loadng</p>)
    }
    if(error instanceof Error) {
        return(<p>{error.message}</p>)
    }
  return (
    <div><ul>
        {
            data.map((data)=>(
               <Link key={data.id} to={`/queryfetch/${data.id}`}> <li>{data.title}</li></Link>
            ))
        }
        </ul></div>
  )
}

export default Reactqueryfetch