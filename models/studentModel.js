
const db = require("../config/db");

exports.getStudents = async (query) => {

 const search = query.search || "";
 const sort = query.sort || "s.id";

 const [rows] = await db.query(
 `
 SELECT 
  s.id,
  s.name,
  s.email,
  s.age,
  d.name AS department
 FROM students s
 LEFT JOIN departments d
 ON s.department_id = d.id
 WHERE s.name LIKE ?
 ORDER BY ${sort}
 `,
 [`%${search}%`]
 );

 return rows;
};

exports.createStudent = async (data) => {

 const { name, email, age, department_id } = data;

 const [result] = await db.query(
 "INSERT INTO students(name,email,age,department_id) VALUES(?,?,?,?)",
 [name,email,age,department_id]
 );

 return result;
};
exports.createDepartment = async (data) => {

 const { name } = data

 const [result] = await db.query(
 "INSERT INTO departments(name) VALUES(?)",
 [name]
 );

 return result;
};

exports.updateStudent = async (id,data)=>{

 const {name,email,age,department_id} = data;

 const [result] = await db.query(
 "UPDATE students SET name=?,email=?,age=?,department_id=? WHERE id=?",
 [name,email,age,department_id,id]
 );

 return result;
};

exports.deleteStudent = async (id)=>{

 const [result] = await db.query(
 "DELETE FROM students WHERE id=?",
 [id]
 );

 return result;
};
