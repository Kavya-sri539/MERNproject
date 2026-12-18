require('dotenv').config();

const app=require('./src/app');
const connectDB=require('./src/config/database');
const port=process.env.PORT || 8000;

// const invokeGeminiAi=require('./src/services/ai.service');

connectDB();
// invokeGeminiAi()

app.listen(port,()=>console.log(`server is running on port ${port}`));