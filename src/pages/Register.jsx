import React, { useState,useEffect } from 'react';
import{useNavigate} from "react-router-dom"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../context/Rirebase';

const Register = () => {
  const firebase = useFirebase();
  const navigate =useNavigate();
  

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');



  useEffect(() =>{
      if(firebase.isLoggedIn){
         navigate("/")
      }
    },[firebase,navigate]);
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('sign up user');

    try {
      await firebase.signupUserWithEmailAndPassword(email, password);
      alert("User Registered Successfully ✅");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className='container mt-5'>
      <Form onSubmit={handleSubmit}>   {/* ✅ Important */}
        
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            onChange={e => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Enter email"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            onChange={e => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Create Account
        </Button>

      </Form>
    </div>
  );
};

export default Register;