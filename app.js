const express = require('express');
const app = express()
const router = require('./src/router/product.route')

// to load variables from .env file
require('dotenv').config();
// console.log(process.env.PORT)


//middlewares
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// routes
app.use('/api/products', router);

app.get('/', (req,res)=>{
    res.json({
        success: true,
        errCode: 200,
        msg: "helloWorld"
    })
})


module.exports = app