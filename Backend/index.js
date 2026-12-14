const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB =require('./config/db')

const app = express()
dotenv.config()
connectDB()

app.use(express.json())
app.use(cors())

const PORT = process.env.PORT || 5000

app.get('/health',(req,res)=>{
    res.status(200).json({message:"Server is running"})
})



const userRouter = require('./routes/userRoute')
const categoryRouter = require('./routes/categoryRoute')
const productRouter = require('./routes/productRoute')
const sliderRouter = require('./routes/sliderRoute')
const orderRouter = require('./routes/orderRoute')
const orderHistoryRouter = require('./routes/orderHistoryRoute')
const contactRouter = require('./routes/contactRoute')

app.use('/api/user',userRouter)
app.use('/api/category',categoryRouter)
app.use('/api/product',productRouter)
app.use('/api/slider',sliderRouter)
app.use('/api/order',orderRouter)
app.use('/api/order-history',orderHistoryRouter)
app.use('/api/contact',contactRouter)


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})