// import {message} from "./nodeJs/message.js"
const message =require("./modules/message.js")
console.log( 'myu ferst nodeJS project ')
console.log(message)
/////////////////////////////////////////

const express = require("express")
const { request } = require("http")
const app = express()

app.use(express.json())

app.get("/info" , (request , response)=>{
    response.send('Hello world ')
})



// mongodb+srv://Vlad:Vlad002016@cluster0.ppgn9bt.mongodb.net/?appName=Cluster0
const mongoose = require("mongoose")
// const { connect } = require("http2")
mongoose
.connect("mongodb+srv://Vlad:Vlad002016@cluster0.ppgn9bt.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("Conect"))
.catch((error) => console.log(error))

/////////////////////////////////////////////////////////
app.listen(5000, ()=>{
    console.log('My back is running on port: 5000')
})
