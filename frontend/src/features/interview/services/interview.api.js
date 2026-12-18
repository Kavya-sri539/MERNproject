import axios from "axios";
const api = axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
})

/**
 * 
 * @description This function is used to generate interview report by sending the job description, self description and resume file to the backend.
 */
export const generateInterviewReport=  async ({jobDescription,selfDescription,resumeFile})=>{
    const formData=new FormData()
    formData.append("jobDescription",jobDescription)
    formData.append("selfDescription",selfDescription)
    formData.append("resume",resumeFile)
    const response=await api.post("api/interview/",formData,{
        headers:{
            "Content-Type":"multipart/form-data"
        }
    })
    return response.data
}  
/**
 * 
 * @description This function is used to get the interview report by id from the backend.
 */
export const getInterviewReportById=  async (interviewId)=>{ 
    const response= await api.get(`api/interview/report/${interviewId}`,null,{
        responseTupe:'blob'
    })
    return response.data
} 
/**
 * 
 * @description This function is used to get all the interview reports from the backend.
 */
export const getAllInterviewReports=async ()=>{
    const response= await api.get("api/interview/")
    return response.data
}

export const generateResumePdf=async ({interviewReportId})=>{
    const response=await api.post(`/api/interview/resume/pdf/${interviewReportId}`,null,{
        responseType:"blob"
    })
    return response.data
}