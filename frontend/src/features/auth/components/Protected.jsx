import { useContext, useState } from 'react'
import {Navigate} from "react-router"
import {useAuth} from "../hooks/useAuth"
import {InterviewContext} from "../../interview/interview.context.jsx"

const Protected = ({children}) => {
  const {loading,user,handleLogout}=useAuth()
  const interviewContext=useContext(InterviewContext)
  const [logoutError,setLogoutError]=useState("")

  if(!interviewContext){
    throw new Error("Protected must be used within InterviewProvider")
  }

  const onLogout=async ()=>{
    setLogoutError("")
    try{
      await handleLogout()
      interviewContext.setReport(null)
      interviewContext.setReports([])
    }catch(error){
      setLogoutError(error.response?.data?.message || "Unable to log out. Please try again.")
    }
  }
  
  if(loading){
    return (<main><h1>loading.......</h1></main>)
  }
  if(!user){
    return <Navigate to={"/login"}/>

  }
  return (
    <>
      <div className="protected-app-controls">
        {logoutError && <p className="protected-app-controls__error" role="alert">{logoutError}</p>}
        <button className="button primary-button" type="button" onClick={onLogout}>
          Log out
        </button>
      </div>
      {children}
    </>
  )
}

export default Protected
//when homepage reloaded user state set to initialposition(i.e login as user state initial s null)
//protected componnent didnt receive user details naviagted to login
//put loading tru by default and useEffect