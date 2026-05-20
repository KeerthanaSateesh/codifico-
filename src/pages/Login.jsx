// import '../pages/Login.css';
// import logo from "../assets/Codifico.png";
// import { useState,useEffect } from 'react';
// import { Navigate } from 'react-router-dom';

// const Textbox = ({ placeholder, type, icon }) => (
//   <div className="login-5-textbox">
//     <i class={`ai-${icon}`} />
//     <input type={type} placeholder={placeholder} autoComplete="off" />
//   </div>
// );

// export const Login = () => {

//   return (
//     <section className="page login-5">
//       <div className="login-5-background"></div>
//       <div className="login-5-card">
//         <img src={logo} />
//         <h2>Welcome back!</h2>
//         <form>
//           <Textbox icon="envelope" type="email" placeholder="Email" />
//           <Textbox icon="lock-on" type="password" placeholder="Password" />

//           <button>Sign In</button>
//           <a>Forgot password?</a>
//         </form>
//         <footer>
//           Need an account? <a href="#">Sign up</a>
//         </footer>
//       </div>
//     </section>
//   );
// };
import "./Login.css";

const Login = () => {
  return (
    <div className="login-container">
      <h2>Login</h2>

      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />

      <button className="primary">Login</button>
    </div>
  );
};

export default Login;