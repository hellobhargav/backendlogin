const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    cpassword: String,
    address: String
})

module.exports = mongoose.model('users', UserSchema)