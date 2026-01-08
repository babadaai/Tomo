const express=require("express")
const router=express.Router()
const {login,register}=require("../controller/authController")
const multer = require('multer');
const upload = multer();


router.post("/register",register)
router.post("/login",login);

module.exports=router