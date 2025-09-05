import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Photos() {
  // create a state
      const[photos,setPhotos] =useState([]);
  
      // create useeffect
      useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/photos')
        .then((response)=>response.json())
        .then((data)=> setPhotos(data))
      },[])
    return (
     
      <table className='table'>
        <thead>
          <tr key={photos.id}>
            <th>AlbumId</th>
            <th>ID</th>
            <th>Title</th>
            <th>URL</th>
            <th>ThumbnailUrl</th>

          </tr>
        </thead>
        <tbody>
          {photos.map(
            (photos)=>
          <tr key={photos.id}>
          <td>{photos.albumId}</td>
          <td>{photos.id}</td>
          <td>{photos.title}</td>
          <td>{photos.url}</td> 
          <td>{photos.thumbnailurl}</td> 

  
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

export default Photos
