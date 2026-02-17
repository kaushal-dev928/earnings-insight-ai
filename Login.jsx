import "../styles/login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">

      <div className="login-card">

        {/* LEFT */}
        <div className="login-left">

          <h2>Welcome Back!</h2>
          <p>Please login to your account.</p>

          <input className="input" placeholder="Email address" />
          <input className="input" type="password" placeholder="Password" />

        <button
 className="login-btn"
 onClick={async ()=>{
   try{
     const res = await fetch("http://localhost:5000/api/auth/login",{
       method:"POST",
       headers:{
         "Content-Type":"application/json"
       },
       body:JSON.stringify({
         email:"kabir@gmail.com",
         password:"123456"
       })
     });

     const data = await res.json();

     localStorage.setItem("token",data.token);
     window.location="/dashboard";

   }catch(err){
     alert("Login failed");
   }
 }}
>
 Login
</button>

          <p className="signup-text">
            Don't have account? <Link to="/signup">Sign up</Link>
          </p>

        </div>

        {/* RIGHT */}
        <div className="login-right">
          <img src="/login-image.jpg" alt="login"/>
        </div>

      </div>

    </div>
  );
}

export default Login;