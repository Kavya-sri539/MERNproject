import {useContext} from "react"
import {AuthContext} from "../auth.context.jsx"
import {register,login,logout} from "../services/auth.api.js"

export const useAuth=()=>{
    const context=useContext(AuthContext)
    const {user,setUser,loading,setLoading}=context //we destrucured what is provided by state layer



    const handleLogin=async ({email,password})=>{
        setLoading(true)
        try{
            const data=await login({email,password})
            setUser(data.user)
            return data.user
        }
        finally{
            setLoading(false)

        }
        
    }
    const handleRegister=async ({username,email,password})=>{
        setLoading(true)
        try{
            const data=await register({username,email,password})
            setUser(data.user)
            return data.user
        }finally{
            setLoading(false)
        }
    }
    const handleLogout=async ()=>{
        setLoading(true)
        try{
            await logout()
            setUser(null)
        }catch(err){
            console.error("Failed to log out:", err)
            throw err
        }finally{
            setLoading(false)
           
        }
        
    }
    return {user,loading,handleLogin,handleRegister,handleLogout}
}
//getanssetuser -call getme api from backend 
//gets data about current user from be,it depends on coookie not on state cookies save permanenetly
//till we have token we can get curent user info