const cloudinary= require("cloudinary").v2
const multer=require('multer')
const {CloudinaryStorage}=require('multer-storage-cloudinary')
//config
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET
})
//cloudinary storage
const storage= new CloudinaryStorage({
   cloudinary:cloudinary,
   params:{
    folder:'TOMO',
    allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
    transformation: [{ width: 1000, height: 1000, crop: 'limit' }]
   }

})
const upload=multer({storage})

module.exports=upload