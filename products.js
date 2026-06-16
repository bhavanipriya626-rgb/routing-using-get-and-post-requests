const express = require('express')
const router = express.Router();

//GET all users 
router.get('/',(req,res)=>{
    res.json({products:['Laptop','Phone','Tablet']});
});

//GET single user by ID (the :id is a URL parameter )
router.get('/:id',(req,res)=>{
    res.json({product:`Product ID ${req.params.id}`});
});

module.exports=router;