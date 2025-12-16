import React from 'react'
import axios from "axios"
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
const fetch = (page)=>{
  return axios.get(`http://localhost:3000/fruit?_page=${page}&_limit=10`).then((res)=>res.data)
}

const Pagination = () => {
  const [page,setPage]=useState(1)
  const {data,isLoading, isError }= useQuery({ queryKey: ["page",page],
     queryFn: ()=>fetch(page),
 keepPreviousData: true    });
     if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error fetching data</p>

  return (
    <div>
      <div className='container'>
           {data.map((item)=>(
        <div key={item.id}> 
            <p>{item.name}</p>
        </div>
      ))}
      </div>
    
    
      <button  className='pag' onClick={()=>setPage((p)=>p-1)} disabled={page===1}>
        
        prev</button>

        {Array.from({ length: 5 }, (_, i) => i + 1).map((pg) => (
  <button key={pg} disabled={page==pg}  onClick={() => setPage(pg)}>
    {pg}
  </button>
))}

      <button className='pag' onClick={()=>setPage((p)=>p+1)} disabled={page===5} >
        
        next</button>
    </div>
  )
}

export default Pagination