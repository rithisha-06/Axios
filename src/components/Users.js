import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
function Users() {
  //create  a state
  const[users,setUsers] = useState([]);

  //To add new Data
    const[newName,setNewName] = useState(" ");
    const[newEmail,setNewEmail]=useState(" ");
    const[newWebsite,setNewWebsite]=useState(" ");
    // const[newCity,setNewCity] = useState(" ");
    // const[newStreet,setNewStreet] = useState(" ");

  
    //To Edit
    const[editingId,setEditingId]=useState(null);
  //create useEffect
  useEffect(() =>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((data)=> setUsers(data))
  },[]  )                                                                              
  function addUser(){
        //stores the name and other details stored in the newName etc
        const name=newName.trim();
        const email=newEmail.trim();
        const website=newWebsite.trim();
        // const city=newCity.trim();
        // const street=newStreet.trim();

        if(name && email && website ){
            fetch('https://jsonplaceholder.typicode.com/users',
                {
                    //create data
                    method:"POST",
                    body:JSON.stringify(
                        {name,email,website}),    //,address:{city,street}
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
                setNewEmail("");
                setNewWebsite("");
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
      setNewEmail(user.email || " ");
      setNewWebsite(user.website || " ")
    }

    //Update (PUT)
    function updateUser(){
      const name = newName.trim();
      const email = newEmail.trim();
      const website= newWebsite.trim();

      if(!editingId || !name ||!email || !website)
        return;
      fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
        {
        method:"PUT",
        headers:{"Content-Type":"application/json; charset=utf-8"},
        body: JSON.stringify({name, email,website})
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
             email,
             website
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
      setNewEmail(" ");
      setNewWebsite( " ")
    }
    // Delete Function
    function deleteUser(id){
      if(!window.confirm("Do you want to delete"))  return;        //Predefined function--> has option like yes or no
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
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
          <th>E-Mail</th>
          <th>Website</th>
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
          <td>{user.email}</td>
          <td>{user.website}</td>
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
                      <td><input type='email' placeholder='Enter mail'value={newEmail}  onChange={(e)=> setNewEmail(e.target.value)}/></td>
                      <td><input type='text' placeholder='Enter Website'value={newWebsite}  onChange={(e)=> setNewWebsite(e.target.value)} /></td>
                      {/* <td><input type='text' placeholder='Enter City'value={newCity}  onChange={(e)=> setNewCity(e.target.value)} /></td>
                      <td><input type='text' placeholder='Enter Street'value={newStreet}  onChange={(e)=> setNewStreet(e.target.value)} /></td>
                      */}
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

export default Users; 