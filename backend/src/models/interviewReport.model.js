const mongoose=require('mongoose');
/**
 * -job description schema string
 * -resume text string
 * or
 * -self description string
 * (or both res dec and self desc)
 * -match score: number
 * 
 * -technical questions :array [{
 *                      question: string,   
 *                     answer: string,
 *                   intention: string,}]
 * -behavioural questions:array  [{
 *                      question: string,   
 *                     answer: string,
 *                   intention: string,}]
 * -skill gaps :array [{
 *                     skill: string,   
 *                    severity: {
 *                       type: string,
 *                      enum: ['low', 'medium', 'high'],    }}]
 * -preparation plan: array of objects based on days [{day1 plan},{day2 plan}]
 * [{
 * day:"",
 * focus:"",
 * tasks:[string]
 * }]
 */
const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"question is required"]
    },
    intention:{
        type:String,
        required:[true,"intention is required"]
    },
    answer:{
        type:String,
        required:[true,"answer is required"]
    }
},{_id:false})
const behaviouralQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"question is required"]
    },
    intention:{
        type:String,
        required:[true,"intention is required"]
    },
    answer:{
        type:String,
        required:[true,"answer is required"]
    }
},{_id:false})
const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"skill is required"]
    },
    severity:{
        type:String,
        enum:['low','medium','high'],
        required:[true,"severity is required"]
    }
},{_id:false})
const preparationPlanSchema=new mongoose.Schema({
    day:{
        type:Number,
        required:[true,"day is required"]
    },
    focus:{
        type:String,
        required:[true,"focus is required"]
    },
    tasks:[{
        type:String,
        required:[true,"task is required"]
    }]
})
const interviewReporrtSchema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"job description is required"]

    },
    resume:{
        type:String
    },
    selfDescription:{
        type:String
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQuestionSchema],
    behaviouralQuestions:[behaviouralQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlan:[preparationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"

    },
    title:{
        type:String,
        required:[true,"title is required"]
    }
},{timestamps:true})


const interviewReportModel=mongoose.model("InterviewReport",interviewReporrtSchema);
module.exports=interviewReportModel; 