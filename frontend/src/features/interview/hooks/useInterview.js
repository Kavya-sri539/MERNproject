import {getAllInterviewReports,getInterviewReportById,generateInterviewReport,generateResumePdf} from "../services/interview.api"

import {useContext,useEffect} from 'react';
import { InterviewContext } from "../interview.context";
import {useParams} from "react-router"
export const useInterview=()=>{
    const context=useContext(InterviewContext)
    const {interviewId}=useParams()
    if(!context){
        throw new Error("useInterview must be use with in InterviewProvider")
    }
    const {loading,setLoading,report,setReport,reports,setReports}=context
    const generateReport=async ({jobDescription,selfDescription,resumeFile})=>{
        setLoading(true)
        try{
            const response=await generateInterviewReport({jobDescription,selfDescription,resumeFile})
            setReport(response.interviewReport)
            return response.interviewReport

        }catch(error){
            console.error("Failed to generate interview report:", error)
            throw error

        }finally{
            setLoading(false)
        }
    }
    const getReportById=async (interviewId)=>{
        setLoading(true)
        try{
            const response=await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        }
        catch(error){
            console.error("Failed to load interview report:", error)
            throw error
        }
        finally{
            setLoading(false)
        }

    }
    const getReports=async()=>{
        setReports([])
        setLoading(true)
        let response=null;
        try{
            response=await getAllInterviewReports()
            setReports(response.interviewReports)
        }
        catch(error){
            console.log(error)
        }
        finally{
            setLoading(false)
        }
        return response.interviewReports

    }

    const getResumePdf=async (interviewReportId)=>{
        setLoading(true)
        const pdfWindow = window.open("", "_blank");
        try{
            const response=await generateResumePdf({interviewReportId})
            const url=window.URL.createObjectURL(response)
            if(pdfWindow){
                pdfWindow.location.href=url
            }else{
                throw new Error("The browser blocked opening the PDF in a new tab.")
            }
        }
        catch(error){
            console.error("error",error)
            pdfWindow?.close()
        }finally{
            setLoading(false)


        }
    }   
    
    


    useEffect(()=>{
        if(interviewId){
            getReportById(interviewId)
        }else{
            getReports()
        }
    },[interviewId])
    return {loading,report,reports,generateReport,getReportById,getReports,getResumePdf}
}

