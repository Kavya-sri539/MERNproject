import {createContext,useEffect,useState} from "react";
import {getMe} from "./services/auth.api.js"

export const AuthContext=createContext()
export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null)//user initailly is not logged in so null
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
        let isMounted=true
        const restoreSession=async()=>{
            try{
                const data=await getMe()
                if(isMounted){
                    setUser(data.user)
                }
            }catch(error){
                if(isMounted){
                    setUser(null)
                    if(error.response?.status!==401){
                        console.error("Failed to restore session:",error)
                    }
                }
            }finally{
                if(isMounted){
                    setLoading(false)
                }
            }
        }

        restoreSession()
        return ()=>{
            isMounted=false
        }
    },[])
    
    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}
//wrap entire app with AuthProvider in main.jsx so that we can access user state in any component of the app
// //in entire app we ave accesss to user state and setUser function to update user state and loading state and setLoading function to update loading state
//we dont access them directly we use other layer hook layer(manage state,api layer) to access them and update them so that we can manage state in one place and not in multiple places
//---------------------------
