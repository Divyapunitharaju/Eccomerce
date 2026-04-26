const mongoose =require('mongoose')
// const Category = require('./category')


const ProductSchema = new mongoose.Schema({
    images:String,
    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category"
    },
    productTypeSize:String,
    productName:String,
    productPrice:Number,
    productType:String

})

module.exports = mongoose.model('Product',ProductSchema)