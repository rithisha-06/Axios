import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
function Database() {
  //create  a state
  const[users,setUsers] = useState([]);

  //To add new Data
    const[newName,setNewName] = useState(" ");
    const[newAge,setNewAge]=useState(" ");
    const[newCity,setNewCity]=useState(" ");
    // const[newCity,setNewCity] = useState(" ");
    // const[newStreet,setNewStreet] = useState(" ");

  
    //To Edit
    const[editingId,setEditingId]=useState(null);
  //create useEffect
  useEffect(() =>{
    fetch(`http://localhost:3001/users`)
    .then((response) => response.json())
    .then((data)=> setUsers(data))
  },[]  )                                                                              
  function addUser(){
        //stores the name and other details stored in the newName etc
        const name=newName.trim();
        const age=newAge.trim();
        const city=newCity.trim();
        // const city=newCity.trim();
        // const street=newStreet.trim();

        if(name && age && city ){
            fetch(`http://localhost:3001/users`,
                {
                    //create data
                    method:"POST",
                    body:JSON.stringify(
                        {name,age,city}),    //,address:{city,street}
                        headers:{
                            "Content-Type":"application/json; charset=utf-8"
                        }
                }
            )
            .then((response)=>response.json())
            .then(data=>{
                /// -spread operator-... used to merge the array with newly created array
                // set user is a global state it is used for storing the names
                setUsers([...users,data]);
                alert("user added successfully!");
                //after adding the name,email,website free up or remove the input field
                setNewName("");
                setNewAge("");
                setNewCity("");
                // setNewCity("");
                // setNewStreet("");
            }
        )
    }
    }

    //Fill form values of Edit ID
    function startEdit(user){
      setEditingId(user.id);
      setNewName(user.name || " ");
      setNewAge(user.age || " ");
      setNewCity(user.city || " ")
    }

    //Update (PUT)
    function updateUser(){
      const name = newName.trim();
      const age = newAge.trim();
      const city= newCity.trim();

      if(!editingId || !name ||!age || !city)
        return;
      fetch(`http://localhost:3001/users/${editingId}`,
        {
        method:"PUT",
        headers:{"Content-Type":"application/json; charset=utf-8"},
        body: JSON.stringify({name, age,city})
        }
      )
      .then((response)  => response.json())
      .then((updated)   => {
        setUsers((prev) =>
          prev.map((u) =>
          u.id === editingId?
          {
             ...u,
             name,
             age,
             city
          }
          : u
        )
       );
       alert("User Updated Successfully!");
       cancelEdit();
      }
    ) 
    .catch(() => alert("Update Failed"));
    }
    // To cancel Edit
    function cancelEdit(){
      setEditingId(null);
      setNewName(" ");
      setNewAge(" ");
      setNewCity( " ")
    }
    // Delete Function
    function deleteUser(id){
      if(!window.confirm("Do you want to delete"))  return;        //Predefined function--> has option like yes or no
        fetch(`http://localhost:3001/users/${id}`,
          {
          method:"DELETE"
          }
        )
        .then(() => {
          setUsers((prev) =>prev.filter((u) => u.id !==id));
          alert("User Deleted Success!")
        }).catch(() => alert("User Delete Failed!"))
    }
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
          <th>Age</th>
          <th>City</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(
          (user) =>
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.age}</td>
          <td>{user.city}</td>
          {/* <td>{user.address.street},{user.address.city}</td> */}
          <td>
            <Button variant='primary' onClick={() => startEdit(user)}>Edit</Button>
            <Button variant='danger' onClick={() => deleteUser(user.id)}>Delete</Button>
          </td>
        </tr>
        )
      }
      </tbody>
      <tfoot>
                  <tr>
                      <td></td>
                      <td><input type='text' placeholder='Enter name'  value={newName}  onChange={(e)=> setNewName(e.target.value)}/></td>
                      <td><input type='email' placeholder='Enter age'value={newAge}  onChange={(e)=> setNewAge(e.target.value)}/></td>
                      {/* <td><input type='text' placeholder='Enter Website'value={newWebsite}  onChange={(e)=> setNewWebsite(e.target.value)} /></td> */}
                      <td><input type='text' placeholder='Enter City'value={newCity}  onChange={(e)=> setNewCity(e.target.value)} /></td>
                      {/* <td><input type='text' placeholder='Enter Street'value={newStreet}  onChange={(e)=> setNewStreet(e.target.value)} /></td> */}
                     
                      <td>
                         {editingId? (
                          <>
                          <Button variant='warning' onClick={updateUser}>Update user</Button>
                          <Button variant='warning' onClick={cancelEdit}>Cancel</Button>
                          </>
                        ): (
                          <Button variant='success' onClick={addUser}>Add User</Button>
                        )}
                      
                      </td> 
                      {/* <td><Button variant='info' onClick={addUser}>Add User</Button></td> */}
                  </tr>
              </tfoot>
    </table>
  );
}

export default Database;