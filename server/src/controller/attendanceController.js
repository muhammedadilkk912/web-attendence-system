import Attendance from "../model/Attendance.js"
import distance from "../utils/distance.js"
  

  const shopLat=9.9312
  const shopLong=76.2673
const checkIn=async(req,res)=>{
    // console.log("inside the checking function")
    // console.log("sented data",req.body)
  const { userId, latitude, longitude, image } = req.body


  const meter = distance(shopLat,shopLong,latitude,longitude)
  console.log("meter",meter)
   // 🔥 NEW: Check if already checked in
//   const existing = await Attendance.findOne({ userId, date })

//   if (existing) {
//     return res.json({ message: "Already checked in today" })
//   }


  if (meter > 100) {
    return res.status(400).json({ message: "You are not near the shop" })
  }

  const date = new Date().toISOString().split("T")[0]

  const data = await Attendance.create({
    userId,
    date,
    checkInTime: new Date(),
    latitude,
    longitude,
    checkInImage: image
  })

  res.status(201).json({message:"attendance marked suceesfully", data})

}

const checkOut=async(req,res)=>{
    const { userId, latitude, longitude, image } = req.body

  const meter = distance(latitude, longitude, shopLat, shopLong)
 
  if (meter > 100) {
    return res.json({ message: "You are not near the shop" })
  }

  const date = new Date().toISOString().split("T")[0]

  const record = await Attendance.findOne({ userId, date })

  // ❗ IMPORTANT CHECK
  if (!record) {
    return res.json({ message: "You have not checked in today" })
  }

  // ❗ Prevent multiple check-outs
  if (record.checkOutTime) {
    return res.json({ message: "Already checked out today" })
  }

  record.checkOutTime = new Date()
  record.checkOutImage = image

  await record.save()

  res.json({message:"check-out successfully"})

}
export {checkIn, checkOut}