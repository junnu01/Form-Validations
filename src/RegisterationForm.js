import React, { useState } from 'react';
import axios from 'axios';

const RegisterationForm = () => {
    const [username, setUserName] =useState('');
    const [password, setPasswordName]=useState('');
    const [error, setError]=useState({});


    const handleSubmit =async(e)=>{
        const validateFormError={};
        if(username.trim()==''){
            validateFormError.username='UserName is Empty'
        }
        if(password.trim()==''){
            validateFormError.password="Password is Empty"
        }

    if(Object.keys(validateFormError).length>0){
        setError(validateFormError);
    }
        e.preventDefault(); 
        try{
            const response= await axios.post('http://localhost:8000/register',{
            username,
            password

        });
        console.log(response.data);
        //Reset Form Fields
        setUserName('');
        setPasswordName('');
        setError({});
    }
    catch (error){
        console.log(error);
    };
    }
    
  return (
    <div>

      <h2>
        Registration Form
      </h2>
      <form onSubmit={handleSubmit}>
       
            <label>UserName : </label>
            <input type='text' value={username} onChange={(e)=>setUserName(e.target.value)}></input><br></br>
            {error.username && <p className="error">{error.username} </p>}
            <label>Password :</label>
            <input type='password' value={password} onChange={(e)=>setPasswordName(e.target.value)}></input>
            {error.password && <p className="error"> {error.password} </p>}
        <button type='submit'>Register </button>
      </form>
   </div>
  );
};

export default RegisterationForm;
