import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Post() {
    // create a state
    const[post,setPost] =useState([]);

    // create useeffect
    useEffect(()=>{
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response)=>response.json())
      .then((data)=> setPost(data))
    },[])
  return (
   
    <table className='table'>
      <thead>
        <tr key={post.id}>
          <th>USERS ID</th>
          <th>ID</th>
          <th>Title</th>
          <th>Body</th>
        </tr>
      </thead>
      <tbody>
        {post.map(
          (post)=>
        <tr key={post.id}>
        <td>{post.usersId}</td>
        <td>{post.ID}</td>
        <td>{post.title}</td>
        <td>{post.body}</td> 

        <td>
            <Button variant='primary'>Edit</Button>
            <Button variant='danger'>Delete</Button>
          </td>
        </tr>
        )}
       
      </tbody>
    </table>
  );
}

export default Post
