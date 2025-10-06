const {Schema, model} = require('mongoose');

const ProductSchema = new Schema({
    title: {type: String, required: true},
    description: {type:String,},
    price: {type:Number, required: true},
    image: {type: String, required: false},
    images: [{type: String}]
})

module.exports = model("Product", ProductSchema);