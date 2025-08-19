/**
 * AttributesSchema.js
 * @description :: Model for the Attribute database collection
 */

const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// const idValidator = require("mongoose-id-validator");

const attributeSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Name of the attribute, e.g., 'Color', 'Size'
  values: [{ type: String, required: true }] // Possible values for this attribute, e.g., ['Red', 'Blue']
});

// Add plugins
attributeSchema.plugin(mongoosePaginate);
attributeSchema.plugin(aggregatePaginate);
// attributeSchema.plugin(idValidator);

module.exports = mongoose.model("Attribute", attributeSchema);
