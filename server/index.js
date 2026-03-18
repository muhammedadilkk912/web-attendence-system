import express from 'express'
import cors from 'cors'
import mongoDb from './src/config/mongoDb.js'
import attendance from './src/routes/attendance.js'


const app=express()
 app.use(express.json())
app.use('/attendance',attendance)


app.get('/non',(req,res)=>{
  res.send("hello world")
})
mongoDb()
app.listen(3001, () => {
  console.log("Server running on port 3001")
})         