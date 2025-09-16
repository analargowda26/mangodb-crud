const express = require('express');
const mongoose = require('mongoose');

const Student = require('./models/student');
const app = express();

app.use(express.json());

const PORT = 3000;

app.listen(PORT,() =>{
    console.log("app is running in port:",PORT);
})


async function connectDB() {
    try {
        await mongoose.connect("mongodb+srv://anala:anala@scooplabs.erb5owr.mongodb.net/?retryWrites=true&w=majority&appName=ScoopLabs");
        console.log("connected mongo db");
    } catch (error) {
        console.log("there is some error",error);
    }
}

connectDB();


app.post('/api/student', async (req,res) =>{
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.status(201).json({
            success: true,
            message: "student created successfully!",
            data: savedStudent,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "error creating student",
            error: error.message,
        });
    }
});

app.get('/api/students', async (req, res) => {
    try{
    const allStudents = await Student.find();
    res.status(200).json({
        success: true,
        message: "getting students data",
        student: allStudents,
    });
} catch(error){
    res.status(400).json({
        success: false,
        message: "error getting students data",
        error: error.message
    });
}
});

app.get('/api/student/:id', async (req,res)=>{
    try{
    const id = req.params.id;
    const studentid = await Student.findById(id);
    res.status(200).json({
        success: true,
        message: "getting students data by id",
        student: studentid,
    });
} catch(error){
    res.status(400).json({
        success: false,
        message: "error fetching the students data by id",
        error: error.message
    });
}
});


app.put('/api/students/:id', async (req,res)=>{
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );
        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: 'student not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Student found successfully',
            data: updatedStudent
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "error finding student data",
            error: error.message
        });
    }
})
app.delete('/api/student/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: 'student not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'student deleted successfully',
            data: deletedStudent,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'error deleting student',
            error: error.message,
        });
    }
});