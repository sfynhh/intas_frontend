import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader } from "lucide-react";
import imageLogo from "../assets/images/logo-sm.png";
import api from "../api/authApi";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAlertShow, setIsAlertShow] = useState("show");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulasi login
    setTimeout( async () => {
      try{
       
        const res = await api.post("/issueauth", {
          username,
          password,
        });
        
         //handle ketika berhasil login
        onLogin();
        navigate("/"); // ke dashboard
        // console.log(res.data);
      } catch (err){
        if (err.response) {
          console.log("ERROR RESPONSE:", err.response.data);
          setError(err.response.data.message || "Terjadi kesalahan saat login.");
        }else{
          console.log("ERROR:", err.message);
        }
      } finally{
          setLoading(false);
      }
      
    
    }, 1000);
  };

  return (
    <>
        <div className="row vh-100">
            <div className="col-lg-3  pr-0 align-center">
                <div className="card mb-0 shadow-none">
                    <div className="card-body">
                        
                        <div className="px-3">
                            <div className="media">
                                <a href="index.html" className="logo logo-admin"><img src={imageLogo} height="55" alt="logo" className="my-3" /></a>
                                <div className="media-body ml-3 align-self-center">                                                                                                                       
                                    <h4 className="mt-0 mb-1">Login </h4>
                                    <p className="text-muted mb-0">Sign in to continue to App.</p>
                                </div>
                            </div>                            
                            
                            <form className="form-horizontal my-4" onSubmit={handleSubmit}>
                              {
                                error && (
                                <div className={`alert alert-warning alert-dismissible fade ${isAlertShow}`} role="alert">
                                            <button type="button" className="close"
                                            onClick={
                                                () => setIsAlertShow("none-view")
                                            }
                                            data-dismiss="alert" aria-label="Close">
                                                <span aria-hidden="true"><i className="mdi mdi-close"></i></span>
                                            </button>
                                            {error}
                                        </div>
                                )
                              }
                                
                                <div className="form-group">
                                    <label htmlFor="username">Username</label>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon1"><i className="mdi mdi-account-outline font-16"></i></span>
                                        </div>
                                        <input type="text" className="form-control" id="username"  value={username}
                                            onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
                                    </div>                                    
                                </div>
    
                                <div className="form-group">
                                    <label htmlFor="userpassword">Password</label>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon2"><i className="mdi mdi-key font-16"></i></span>
                                        </div>
                                        <input type="password" className="form-control" id="userpassword"value={password}
                                            onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
                                    </div>                                
                                </div>
    
                                {/* <div className="form-group row mt-4">
                                    <div className="col-sm-12 text-right">
                                        <a href="pages-recoverpw-2.html" className="text-muted font-13"><i className="mdi mdi-lock"></i> Forgot your password?</a>                                    
                                    </div>
                                </div> */}
    
                                <div className="form-group mb-0 row">
                                    <div className="col-12 mt-2">
                                        <button className="btn btn-primary btn-block waves-effect waves-light btn-round bg-gradient-main" type="submit">
                                            
                                           {
                                            loading ? "Memproses..." :
                                            <>
                                                Log In
                                                <i className="mdi mdi-login ml-1"></i>
                                            </>
                                           } 
                                            
                                        </button>
                                    </div>
                                </div>                            
                            </form>
                        </div>
                     
                    </div>
                </div>
            </div>
            <div className="col-lg-9 p-0 d-flex justify-content-center">
                <div className="accountbg d-flex align-items-center"> 
                    <div className="account-title text-white text-center">
                        <img src="assets/images/logo-sm.png" alt="" className="thumb-sm" />
                        <h4 className="mt-3">Welcome To Frogetor</h4>
                        <div className="border w-25 mx-auto border-primary"></div>
                        <h1 className="">Let's Get Started</h1>
                        <p className="font-14 mt-3">Don't have an account ? <a href="" className="text-primary">Sign up</a></p>
                       
                    </div>
                </div>
            </div>
        </div>
       
    </>
  );
};

export default Login;