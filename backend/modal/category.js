const mongoose = require('mongoose')


const CategorySchema = new mongoose.Schema({
    title:String,
    subtitle:String,
    discount:String,
    itemCount:Number,
    images:[String]
}
)

module.exports = mongoose.model('Category',CategorySchema)