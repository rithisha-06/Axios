import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Todos() {

     // create a state
            const[todos,setTodos] =useState([]);
        
            // create useEffect
            useEffect(()=>{
              fetch('https://jsonplaceholder.typicode.com/todos')
              .then((response)=>response.json())
              .then((data)=> setTodos(data))
            },[])
          return (
           
            <table className='table'>
              <thead>
                <tr key={todos.id}>
                  <th>UserId</th>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Completed</th>
                </tr>
              </thead>
              <tbody>
                {todos.map(
                  (todos)=>
                <tr key={todos.id}>
                <td>{todos.userId}</td>
                <td>{todos.ID}</td>
                <td>{todos.title}</td>
                <td>{String(todos.completed)}</td> 
        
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

export default Todos
