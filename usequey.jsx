import { useQueries } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const fetch = async (id) => {
  const res = await axios.get(`http://localhost:3000/post/${id}`);
  return res.data;
};


const MultiplePost = ({ postid }) => {
  const postquery = useQueries({
    queries: postid.map((id) => ({
      queryKey: ['post', id],
      queryFn: () => fetch(id),
    })),
  });

  const isLoading = postquery.some((q) => q.isLoading);

  if (isLoading) return <p>Loading...</p>;
 console.log(postquery)
  return (
    <div>
      {postquery.map((q, i) => (
        <div key={i}>
          <h4>{q.data?.id}</h4>
          <p>{q.data?.title}</p>
        </div>
      ))}
    </div>
  );
};

const Usequey = () => {
  const postid = [101, 103, 102, 104];
  return <MultiplePost postid={postid} />;
};

export default Usequey;
