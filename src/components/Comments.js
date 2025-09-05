import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Comments() {
    // create a state
        const[comments,setComments] =useState([]);
    
        // create useeffect
        useEffect(()=>{
          fetch('https://jsonplaceholder.typicode.com/comments')
          .then((response)=>response.json())
          .then((data)=> setComments(data))
        },[])
      return (
       
        <table className='table'>
          <thead>
            <tr key={comments.id}>
              <th>PostId</th>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Body</th>
            </tr>
          </thead>
          <tbody>
            {comments.map(
              (comments)=>
            <tr key={comments.id}>
            <td>{comments.postId}</td>
            <td>{comments.ID}</td>
            <td>{comments.name}</td>
            <td>{comments.email}</td> 
            <td>{comments.body}</td> 
    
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

export default Comments
