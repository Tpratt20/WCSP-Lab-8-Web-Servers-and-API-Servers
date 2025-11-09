// use npx nodemon to run server and autoupdate
// navigate to localhost:3000 to view webpage
// The main web server file that controls everything
// It's going to delegate the work to other parts of the project

//Imports express and path
const express = require('express')
const path = require('path')

// imports index.js
const indexRouter = require('./routes/index')

const app = express()  // constructor 

// Shows path and express where to find static files like stylesheets
const staticFileLocation = path.join(__dirname, 'public')
app.use(express.static(staticFileLocation))

// Shows express where to find views
app.set('views', path.join(__dirname, 'views'))
// Tells express that it's using handlebars as it's view engine
app.set('view engine', 'hbs')

// Tells express to use routes/index as it's router
app.use('/', indexRouter)

// Tells express to use port 3000 unless told otherwise. Contains a callback function to let developer know the server is running
let server = app.listen(process.env.port || 3000, function() {
    console.log('server running')
})