import axios from 'axios';
import React, { useEffect, useState } from 'react'
const API_URL="https://jsonplaceholder.typicode.com/comments"
function Comments() {
    const [comment,setComment]=useState([]);
    useEffect(()=>{
     axios.get(API_URL)
     .then(res=>{
        setComment(res.data.slice(0,5));
     })
    },[]
    )

    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[editId,setEditId]=useState("");
    const addPost=()=>{
        if(!name || !email){
            alert("field cant't be empty");
            return;
        }
        axios.post(API_URL,
            {
                name,
                email,
                userId:1
            }
        )
        .then(res=>{
            setComment([...comment,res.data]);
            setName("");
            setEmail("");
            alert("post added successfully");
        })
    }
    const startEdit=(comment)=>{
      setEditId(comment.id);
      setName(comment.name);
      setEmail(comment.email);
    }
    const updatecomment=()=>{
      axios.patch(`${API_URL}/${editId}`,
            {
              name,
              email,
              postId:1
            }
      )
      .then(()=>{
        setComment(
          comment.map(p=>
            p.id===editId ? {...p,name,email} : p
          )
        );
        alert("comment updated succesfully")
      }
      )
    }
    const clearcomment=()=>{
        setEditId("");
        setName("");
        setEmail("");
    }

  return (
    <div>
        <h3>Comment List</h3>
        <table className='table table-bordered'>
          <thead>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
          </thead>
          <tbody>
            {
                comment.map(comment=>(
                  <tr key={comment.id}>
                    <td>{comment.id}</td>
                    <td>{comment.name}</td>
                    <td>{comment.email}</td>
                    <td>
                      <button className='btn btn-success' onClick={()=>startEdit(comment)}>Edit</button>
                      <button className='btn btn-danger'>Delete</button>
                    </td>
                  </tr>
                )
                )
            }
          </tbody>
          <tfoot>
            <tr>
                <td></td>
                <td>
                    <input className='form-control'
                    placeholder='enter name'
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    />
                </td>
                <td>
                    <input className='form-control'
                    placeholder='enter email'
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    />
                </td>
                <td>{
                  editId ?(
                    <>
                    <button className='btn btn-primary' onClick={updatecomment}>update</button>
                    <button className='btn btn-warning' onClick={clearcomment}>cancel</button>
                    </>
                  ):
                   ( <button className='btn btn-primary' onClick={addPost}>ADD</button>)
                  }
                </td>
            </tr>
          </tfoot>
        </table>
    </div>
  )
}

export default Comments