import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

const fetchpost=()=>{
    return axios.get("http://localhost:3000/post").then((res)=>res.data)
}
const One = () => {
    const {data,isLoading,error,refetch}=useQuery({
        queryKey:["post"],
        queryFn:()=>fetchpost(),
        enabled:false   ,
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
        {data &&
            data.map((data)=>(
                <li key={data.id}>{data.title}</li>
            ))
        }
        <button onClick={refetch}>fetch</button>
        </ul></div>
  )
}

export default One