// handle receiving data from the user 
// doing the math 
// sending the result back to the user 

// Imports express and it's Router method
const express = require('express')
const router = express.Router()

//home page

// returns index.hbs upon receiving a get request for the homepage
router.get('/', function(req, res, next) {

    res.render('index')
})

// Routes /calculate_bmi get requests
router.get('/calculate_bmi', function(req, res, next) {

    // Retrieves the users query data from the url and stores them in variables
    let formData= req.query
    console.log(formData)

    let height = formData.height

    let weight = formData.weight

    // converts data to BMI
    const bmi = weight / (height * height)


    // Addition check to make sure values are valid
    // Uses hbs to render either an error message or the users BMI in results.hbs
    if (height <= 0 || weight <= 0) {
        res.render('results', {
            error: 'Please enter numeric values greater than 0',
            bmi: ''
        })
    } else {
    res.render('results', {
        bmi: 'Your body mass index is ' + bmi.toFixed(2),
        error: ''
    })
    }
})

module.exports = router