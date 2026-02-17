import { useState } from "react";
import "../styles/login.css";

function Signup(){

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleSignup = async ()=>{

    if(!name || !email || !password){
      return alert("Please fill all fields");
    }

    try{

      const res = await fetch("http://localhost:5000/api/auth/signup",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({name,email,password})
      });

      const data = await res.json();

      if(res.ok){
        alert("Signup successful ✅");
        window.location="/";
      }else{
        alert(data.message || "Signup failed");
      }

    }catch{
      alert("Server error");
    }
  }

  return(
    <div className="login-container">

      <div className="login-card">

        <div className="login-left">

          <h2>Create Account</h2>
          <p>Sign up to continue</p>

          <input className="input" placeholder="Name"
            onChange={e=>setName(e.target.value)}
          />

          <input className="input" placeholder="Email"
            onChange={e=>setEmail(e.target.value)}
          />

          <input className="input" type="password" placeholder="Password"
            onChange={e=>setPassword(e.target.value)}
          />

          <button className="login-btn" onClick={handleSignup}>
            Signup
          </button>

          <p className="signup-text">
            Already have account?
            <span onClick={()=>window.location="/"}> Login</span>
          </p>

        </div>

        <div className="login-right">
          <img src="/login-image.jpg" alt="signup"/>
        </div>

      </div>

    </div>
  )
}

export default Signup;