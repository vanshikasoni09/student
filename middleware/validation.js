
const {body,validationResult} = require("express-validator");

exports.validateStudent = [
 body("name").notEmpty(),
 body("email").isEmail(),
 body("age").isInt({min:1}),

 (req,res,next)=>{

  const errors = validationResult(req);

  if(!errors.isEmpty()){

   return res.status(400).json({errors:errors.array()});

  }

  next();

 }
];
