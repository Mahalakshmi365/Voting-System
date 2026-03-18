import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';

import votingRoutes from './routes/votingRoutes.js';

const app = express()

// configure bodyParser
app.use(bodyParser.json())


const PORT = process.env.PORT || 5000


// connection with database
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!")
})
.catch((error) => {
    console.log(`${error}`)
})


// ROUTES
app.use('/voting', votingRoutes)


app.listen(PORT, () => {
    console.log(`Server Started and running at ${PORT}`)
})