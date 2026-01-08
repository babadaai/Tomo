const Rafting=require('../model/rafting')

const createRafting=async(req,res)=>{
    try{
         console.log("HEADERS Content-Type:", req.headers['content-type']);
        console.log("RAW BODY:", req.body);
        console.log("RAW FILES:", req.files);

         if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Server received an empty body. Ensure you are sending 'multipart/form-data' correctly.",
                receivedBody: req.body
            });
        }
        const { title, RiverName, price } = req.body;
        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'title' is required.",
                receivedBody: req.body
            });
        }
        if (!RiverName) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'River Name ' is required.",
                receivedBody: req.body
            });
        }
        if (isNaN(price)) {
            return res.status(400).json({
                success: false,
                message: "Validation Error: 'price' must be a number : " + price,
                receivedBody: req.body
            });
        }
         const galleryUrls = req.files ? req.files.map(file => file.path) : [];
          const newRafting = await Rafting.create({
                     title: title,
                     price: parsedprice,
                     RiverName,
                     description,
                     included: req.body.included ? JSON.parse(req.body.included) : [],
                     excluded: req.body.excluded ? JSON.parse(req.body.excluded) : [],
                     gallery: galleryUrls
                 });
         res.status(201).json(newRafting)
    }
    catch(err){
         console.error("Database Error:", err.message);
        res.status(400).json({ success: false, message: err.message });

    }

}
const getRafting=async(req,res)=>{
    try {
        const rafting = await Rafting.find().sort({ createdAt: -1 });
        res.status(200).json(rafting);
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
}
const deleteRafting=async(req,res)=>{
     try {
        const deletedRafting = await Rafting.findByIdAndDelete(req.params.id);
        if (!deletedRafting) {
          return res.status(404).json({ message: "Trekking package not found" });
        }
        res.status(200).json({ message: "Trekking package deleted successfully" });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }

}

module.exports={createRafting, getRafting, deleteRafting}