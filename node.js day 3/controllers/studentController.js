import Student from "../models/studentModel.js";
 // create student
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
 // get student
export const getStudents = async (req,res)=>{
    try {
        const students = await Student.find()
        res.status(200).json({
            message:"Students fetched successfully",
            data:students
        })
        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
    
}
   
//update student
export const updateStudent = async (req,res)=>{
    try {
        const student= await Student.findByIdAndUpdate(req.params.id,
            req.body,
            {new:true, //{ new: true } → Updated student details return pannum.
             runValidators: true}  //runValidators: true → Update pannumbodhu schema validation run pannum.
        )
        if(!student){
            return res.status(404).json({
                message:"student not found"
            })
        }
        res.status(200).json({
            message:"Student updated successfully",
            data: student
        })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

// delete student

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully",
      data: student
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};