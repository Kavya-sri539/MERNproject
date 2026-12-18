import {useState} from 'react'
import "../auth.form.scss"
import {useNavigate,Link} from "react-router"
import { useAuth } from '../hooks/useAuth.js'

const Login = () => {
    const {loading,handleLogin}=useAuth()
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [authError,setAuthError]=useState("")
    const navigate=useNavigate();
    const handleSubmit =async (e) => {
        e.preventDefault();
        setAuthError("")
        try{
            await handleLogin({email,password})
            navigate("/")
        }catch(error){
            setAuthError(error.response?.data?.message || "Login failed. Please check your credentials.")
        }
    };
    if(loading){
        return (<main><h1>loading........</h1></main>)
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            {authError && <p className="auth-error" role="alert">{authError}</p>}
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input onChange={(e)=>{setEmail(e.target.value)}} type="email" id="email" name="email" placeholder="Enter your email" required />

                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input onChange={(e)=>{setPassword(e.target.value)}} type="password" id="password" name="password" placeholder="Enter your password" required />
                </div>
                <button className="button primary-button" type="submit">
                    Login
                </button>

            </form>
            <p> dont have an account ? <Link to="/register">Register</Link></p>

        </div>
    </main>
  )
}

export default Login
