import React, { useEffect } from 'react'
import axios from 'axios'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useInView } from "react-intersection-observer"
const fetch = ({ pageParam = 1 }) => {
  return axios
    .get(`http://localhost:3000/fruit?_page=${pageParam}&_limit=10`)
    .then((res) => res.data)
}

const Infinitescroll = () => {
  const { data, isLoading, isError, error,fetchNextPage,hasNextPage } = useInfiniteQuery({
    queryKey: ['item'],
    queryFn: fetch,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 10) {
        return undefined
      } else {
        return allPages.length + 1
      }
    },
  })

  const{ref,inView}=useInView()
useEffect(() => {
  if (inView && hasNextPage) {
    fetchNextPage()
  }
}, [inView, hasNextPage, fetchNextPage])

  if (isLoading) {
    return <p>page is loading</p>
  }

  if (isError) {
    return <p>{error.message}</p>
  }

  console.log(data)

  return <div>
    <div>
     {data?.pages.map((page, i) => (
        <div key={i}>
          {page.map((fruit) => (
            <p key={fruit.id}>
              {fruit.id}. {fruit.name} — {fruit.colour} ({fruit.vitamin})
            </p>
          ))}
        </div>
      ))}

    </div>
    <div ref={ref}>
      load
    </div>
  </div>
}

export default Infinitescroll
