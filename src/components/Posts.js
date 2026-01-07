import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function Posts() {
    // state to store posts
    const [posts, setPosts] = useState([]);

    // state for input fields
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    // state for edit mode
    const [editId, setEditId] = useState(null);

    // fetch posts when component loads
    useEffect(() => {
        axios.get(API_URL)
            .then(res => {
                setPosts(res.data.slice(0, 5));
            })
            .catch(err => console.log(err));
    }, []);

    // add post
    const addPost = () => {
        if (!title || !body) {
            alert("Field should not be empty!");
            return;
        }

        axios.post(API_URL, {
            title,
            body,
            userId: 1
        })
        .then(res => {
            setPosts([...posts, res.data]);
            setTitle("");
            setBody("");
            alert("Post Added Successfully!");
        });
    };

    // start edit
    const startEdit = (post) => {
        setEditId(post.id);
        setTitle(post.title);
        setBody(post.body);
    };

    // update post
    const updatePost = () => {
        axios.patch(`${API_URL}/${editId}`, {
            title,
            body
        })
        .then(() => {
            setPosts(
                posts.map(p =>
                    p.id === editId ? { ...p, title, body } : p
                )
            );
            setEditId(null);
            setTitle("");
            setBody("");
            alert("Post Updated Successfully!");
        });
    };

    // delete post
    const deletePost = (id) => {
        if (!window.confirm("Are you sure you want to delete?")) return;

        axios.delete(`${API_URL}/${id}`)
        .then(() => {
            setPosts(posts.filter(p => p.id !== id));
            alert("Post Deleted Successfully!");
        });
    };

    // cancel edit
    const cancelEdit = () => {
        setEditId(null);
        setTitle("");
        setBody("");
    };

    return (
        <div className="container mt-4">
            <h3 className="mb-3">Post List</h3>

            <table className="table table-bordered text-center">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>TITLE</th>
                        <th>BODY</th>
                        <th>ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {posts.map(post => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => startEdit(post)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deletePost(post.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

                <tfoot>
                    <tr>
                        <td></td>
                        <td>
                            <input
                                className="form-control"
                                placeholder="Enter Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </td>
                        <td>
                            <input
                                className="form-control"
                                placeholder="Enter Body"
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                            />
                        </td>
                        <td>
                            {editId ? (
                                <>
                                    <button
                                        className="btn btn-success btn-sm me-2"
                                        onClick={updatePost}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={cancelEdit}
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={addPost}
                                >
                                    Add
                                </button>
                            )}
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}

export default Posts;