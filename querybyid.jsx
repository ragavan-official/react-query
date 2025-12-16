import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'

const fetchbyid = (postId) => {
  return axios.get(`http://localhost:3000/post/${postId}`)
}

const Querybyid = () => {
  const { postId } = useParams()

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => fetchbyid(postId),
  })

  if (isLoading) return <p>Loading...</p>
  if (error instanceof Error) return <p>{error.message}</p>

  const post = data?.data  // access actual response data

  return (
    <div>
      <ul>
        <li>{post.title}</li>
        <li>{post.bio}</li>
      </ul>
    </div>
  )
}

export default Querybyid
