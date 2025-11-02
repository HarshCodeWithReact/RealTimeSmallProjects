import React from "react";

import logo from "./assets/Apple.png";
import logob from "./assets/google.png";

const App = () => {
  return (
    <div className="login-container">
      <h2 className="form-title">Logo in with</h2>
      <div className="social-login">
        <button className="social-button">
          <img src={logo} alt="Apple" className="social-icon" />
          Apple
        </button>
        <button className="social-button">
          <img src={logob} alt="Google" className="social-icon" />
          Apple
        </button>
      </div>

      <p className="separator">
        <span>or</span>
      </p>
      <form action="#" className="login-form">
        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Email adderess"
            className="input-field"
            required
          />
          <i className="material-symbols-outlined">mail</i>
        </div>

        <div className="input-wrapper">
          <input
            type="password"
            placeholder="Password"
            className="input-field"
            required
          />
          <i className="material-symbols-outlined">lock</i>
        </div>
        <a href="#" className="forgot-pass-link">
          Forgot Password
        </a>
        <button className="login-button">LogIn</button>
      </form>
      <p className="sighup-text">
        Dont have account ?<a href="#">Signup Now</a>
      </p>
    </div>
  );
};

export default App;
