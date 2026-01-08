const mongoose=require("mongoose")

const rafting=new mongoose.Schema({
     title: {
      type: String,
      required: true
    },
      RiverName: {
        type: String,
        required: [true, 'Package name is required'],
       
    },
     price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    description: {
        type: String,
        
    },
    included: [String],
    excluded: [String],
    gallery: [{
        type: String 
    }],

},{ 
    timestamps: true 
})
module.exports=mongoose.model('Rafting',rafting)