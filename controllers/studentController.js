
const studentService = require("../services/studentService");

exports.getStudents = async (req,res)=>{

 try{

  const data = await studentService.getStudentsService(req.query);

  res.json(data);

 }catch(err){

  res.status(500).json({error:err.message});

 }

};

exports.createStudent = async (req,res)=>{

 try{

  await studentService.createStudentService(req.body);

  res.json({message:"Student created"});

 }catch(err){

  res.status(500).json({error:err.message});

 }

};
exports.createDepartment = async (req,res)=>{

 try{

  await studentService.createDepartmentService(req.body);

  res.json({message:"Department created"});

 }catch(err){

  res.status(500).json({error:err.message});

 }

};

exports.updateStudent = async (req,res)=>{
 try{
  await studentService.updateStudentService(req.params.id, req.body);
  res.json({message:"Student updated"});
 }catch(err){
  res.status(500).json({error:err.message});
 }
};

exports.deleteStudent = async (req,res)=>{
 try{
  await studentService.deleteStudentService(req.params.id);
  res.json({message:"Student deleted"});
 }catch(err){
  res.status(500).json({error:err.message});
 }
};
