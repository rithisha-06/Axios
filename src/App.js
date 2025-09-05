import React from 'react'
// import Users from './components/User'
import 'bootstrap/dist/css/bootstrap.min.css';
import Post from './components/Post';
import Comments from './components/Comments';
import Photos from './components/Photos';
import Todos from './components/Todos';
import Database from './components/Database';

function App() {
  return (
    <div>
      <h2>USers List</h2>
      <Database/>
      <hr/>
      <h2>Posts List</h2>
      <Post/>
      <hr/>
      <h2>Comments List</h2>
      <Comments/>
      <hr/>
      <h2>Photos List</h2>
      <Photos/>
      <hr/>
      <h2>Todos List</h2>
      <Todos/>
      
      <hr/>
    </div>
  )
}

export default App