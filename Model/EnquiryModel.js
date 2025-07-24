const mongoose = require('mongoose')
const EnquirySchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    message: String
})

module.exports = mongoose.model('enquiries', EnquirySchema)