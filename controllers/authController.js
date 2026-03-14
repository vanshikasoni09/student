
const jwt = require("jsonwebtoken");

exports.login = async (req,res)=>{

 const {email} = req.body;

 const token = jwt.sign({email},"secretkey",{expiresIn:"1h"});

 res.json({token});

};
