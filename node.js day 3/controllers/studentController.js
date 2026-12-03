import Student from "../models/studentModel.js";

export const addStudent = async (req,res)=>{
    try {
      const student =await Student.create(req.body)     
      res.status(201).json({
         message: "Student added successfully",
         data: student
      })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
}
   