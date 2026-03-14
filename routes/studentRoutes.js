
const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");
const {verifyToken} = require("../middleware/auth");
const {validateStudent} = require("../middleware/validation");

router.get("/students", verifyToken, studentController.getStudents);

router.post(
 "/students",
 verifyToken,
 validateStudent,
 studentController.createStudent
);
router.post(
 "/departments",
 studentController.createDepartment
);

router.put("/students/:id", verifyToken, validateStudent, studentController.updateStudent);
router.delete("/students/:id", verifyToken, studentController.deleteStudent);

module.exports = router;
