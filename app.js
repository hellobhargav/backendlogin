require('./db')

const express = require('express')
const EnquiryModel = require('./Model/EnquiryModel')
const UserModel = require('./Model/UserModel')
const app = express();
const cors = require('cors');
const jwt = require('jsonwebtoken')

app.use(cors())
app.use(express.json())



//Signup - users register

app.post('/register', async (req, res) => {
    const { email, password, cpassword, name } = req.body

    let exist = await UserModel.findOne({ email: email })
    if (exist) {
        return res.status(400).json({ message: "Email already exist" })
    }

    if (password != cpassword) {
        return res.status(400).json({ message: "Password and Confirm Password does not match" })
    }

    const user = new UserModel(req.body)
    const result = await user.save()
    res.send(result)
})


app.post('/login', async (req, res) => {
    const { email, password } = req.body
    const user = await UserModel.findOne({ email: email })
    if (!user) {
        return res.status(400).json({ message: "User Not Found" })
    }

    if (user.password !== password) {
        return res.status(400).json({ message: "Invalid  Password" })
    }

    const payload = {
        id: user._id
    }

    //Create a token
    const token = jwt.sign(payload, 'jsonSecret', { expiresIn: '1h' })
    res.send({ token })
})

const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).send('Access denied. No token provided.');
    const decoded = jwt.verify(token, 'jsonSecret')
    console.log(decoded);
    
    req.user = decoded;
    next()
}

//jwt verify
app.get('/dashboard', auth, async (req, res) => {
    const exist = await UserModel.findOne({ _id: req.user.id })
    if (!exist) {
        return res.status(400).json({ message: "User Not Found" })
    }
    else {
        res.send(exist)
    }
})


//read
app.get('/enquiries', async (req, res) => {
    const enquiries = await EnquiryModel.find()
    res.json({ enquiries })
})

app.post('/enquiries', async (req, res) => {
    const enquiry = new EnquiryModel(req.body)
    const result = await enquiry.save()
    res.json({ result })

})

app.get('/enquiries/:id', async (req, res) => {
    const id = req.params.id
    const enquiry = await EnquiryModel.findOne({ _id: id })
    res.json({ enquiry })
})

app.delete('/enquiries/:id', async (req, res) => {
    const id = req.params.id
    const result = await EnquiryModel.deleteOne({ _id: id })
    res.json({ result })
})

app.put('/enquiries/:id', async (req, res) => {
    const id = req.params.id
    const enquiry = await EnquiryModel.updateOne({ _id: id }, req.body)
    res.json({ enquiry })
})

app.listen(5000, () => console.log('API Started'))