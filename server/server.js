const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/resumes', require('./routes/resumeRoutes'));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoAtlas connected'))
.catch((err) => console.log('MongoAtlas connection error:', err));

const resumeParseRoute = require("./routes/resumeParseRoute");
app.use("/api", resumeParseRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
