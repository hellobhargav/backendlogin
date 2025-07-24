const mongoose = require('mongoose')
const url = 'mongodb+srv://bhargavwd:Bhargav123@mern9am.gfjwjcn.mongodb.net/tours?retryWrites=true&w=majority&appName=mern9am'

mongoose.connect(url)
    .then(() => console.log('Connected to MongoDB...'))
    .catch(err => console.log(err.message))