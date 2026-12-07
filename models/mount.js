const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const mountSchema = new Schema({
name: { type: String, trim: true, required: true },
description: { type: String, trim: true, required: true },
image: { type: String, trim: true, required: true, unique: true },
patch: { type: String, trim: true, required: true },
obtained: { type: String, trim: true, required: true },

});
module.exports = mongoose.model("mount", mountSchema);