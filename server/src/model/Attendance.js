import mongoose from "mongoose"
const attendanceSchema = new mongoose.Schema({
  userId: String,
  date: String,
  checkInTime: String,
  checkOutTime: String,
  latitude: Number,
  longitude: Number,
  checkInImage: String,
  checkOutImage: String
})
export default  mongoose.model("Attendance", attendanceSchema)