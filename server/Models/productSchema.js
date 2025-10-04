// const productSchema = {
//   "$schema": "http://json-schema.org/draft-07/schema#",
//   "type": "array",
//   "items": {
//     "type": "object",
//     "properties": {
//       "id": {
//         "type": "string",
//         "description": "Unique identifier for the product"
//       },
//       "name": {
//         "type": "string",
//         "description": "Name of the product"
//       },
//       "price": {
//         "type": "string",
//         "description": "Original price of the product"
//       },
//       "limitedPrice": {
//         "type": "string",
//         "description": "Discounted price of the product"
//       },
//       "offer": {
//         "type": "string",
//         "description": "Offer description, e.g., '33% OFF'"
//       },
//       "earliestDelivery": {
//         "type": "string",
//         "description": "Earliest delivery time, e.g., 'Today'"
//       },
//       "image": {
//         "type": "string",
//         "format": "uri",
//         "description": "URL of the product image"
//       },
//       "rating": {
//         "type": "string",
//         "description": "Product rating, e.g., '4.5 ★'"
//       },
//       "bestSeller": {
//         "type": "boolean",
//         "description": "Indicates if the product is a best seller"
//       },
//       "description": {
//         "type": "string",
//         "description": "Description of the product"
//       },
//       "inStock": {
//         "type": "boolean",
//         "description": "Indicates if the product is in stock"
//       },
//       "city": {
//         "type": "string",
//         "description": "City associated with the product"
//       }
//     },
//     "required": ["id", "name", "price", "limitedPrice", "offer", "earliestDelivery", "image"]
//   }
// };

// module.exports = productSchema;




const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },       // Cake name
    price: { type: Number, required: true },      // Original price
    limitedPrice: { type: Number },               // Discounted price
    offer: { type: String },                      // Offer like "25% OFF"
    earliestDelivery: { type: String },           // e.g. "Today", "Tomorrow"
    image: { type: String },                      // Cake image URL
    rating: { type: Number },                     // e.g. 4.5
    bestSeller: { type: Boolean, default: false },
    description: { type: String },
    inStock: { type: Boolean, default: true },
    city: { type: String }                        // City availability
  },
  { timestamps: true }
);

module.exports = mongoose.model("cakeshop", productSchema, "cakeshops");

