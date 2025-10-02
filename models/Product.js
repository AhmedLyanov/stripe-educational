const {Schema, model} = require('mongoose');

const ProductSchema = new Schema({
    title: {type: String, required: true},
    description: {type:String,},
    price: {type:Number, required: true}
})

module.exports = model("Product", ProductSchema);