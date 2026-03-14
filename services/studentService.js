
const studentModel = require("../models/studentModel");

exports.getStudentsService = async (query) => {
 return await studentModel.getStudents(query);
};

exports.createStudentService = async (data) => {
 return await studentModel.createStudent(data);
};
exports.createDepartmentService = async (data) => {
 return await studentModel.createDepartment(data);
};
exports.updateStudentService = async (id,data)=>{
 return await studentModel.updateStudent(id,data);
};

exports.deleteStudentService = async (id)=>{
 return await studentModel.deleteStudent(id);
};
