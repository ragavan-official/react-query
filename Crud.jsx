import React, { useState } from 'react';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API = "http://localhost:3000/post";

const fetch = async () => {
  const { data } = await axios.get(API);
  return data;
};

const createpost = async (newpost) => {
  const { data } = await axios.post(API, newpost);
  return data;
};

const deletepost = async (id) => {
  await axios.delete(`${API}/${id}`);
};

const updatepost = async (updatepostdata) => {
  const { data } = await axios.put(`${API}/${updatepostdata.id}`, updatepostdata);
  return data;
};

const Crud = () => {
  const queryclient = useQueryClient();
  const [npt, setNpt] = useState('');
  const [npb, setNpb] = useState('');
  const [edit, setEdit] = useState(null);

  const { data: post, isLoading, isError, error } = useQuery({
    queryKey: ["post"],
    queryFn: fetch,
  });

  const createmutation = useMutation({
    mutationFn: createpost,
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["post"] });
    },
  });

  const deletemutation = useMutation({
    mutationFn: deletepost,
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["post"] });
    },
  });

  const updatemutation = useMutation({
    mutationFn: updatepost,
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["post"] });
      setEdit(null);
    },
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!npt || !npb) return;
    createmutation.mutate({ title: npt, bio: npb });
    setNpt('');
    setNpb('');
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure?")) {
      deletemutation.mutate(id);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updatemutation.mutate(edit);
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>{error.message}</p>;

  return (
    <div>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          value={npt}
          onChange={(e) => setNpt(e.target.value)}
          placeholder="title"
        />
        <input
          type="text"
          value={npb}
          onChange={(e) => setNpb(e.target.value)}
          placeholder="bio"
        />
        <button type="submit">create post</button>
      </form>

      <div>
        {post.map((p) => (
          <div key={p.id}>
            {edit?.id === p.id ? (
              <form onSubmit={handleUpdate}>
                <input
                  type="text"
                  value={edit.title}
                  onChange={(e) => setEdit({ ...edit, title: e.target.value })}
                />
                <input
                  type="text"
                  value={edit.bio}
                  onChange={(e) => setEdit({ ...edit, bio: e.target.value })}
                />
                <button type="submit">save</button>
                <button type="button" onClick={() => setEdit(null)}>
                  cancel
                </button>
              </form>
            ) : (
              <>
                <h4>{p.title}</h4>
                <h5>{p.bio}</h5>
                <button onClick={() => setEdit(p)} style={{ backgroundColor: "green" }}>
                  edit
                </button>
                <button onClick={() => handleDelete(p.id)} style={{ backgroundColor: "red" }}>
                  delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Crud;
