const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    uniqueID: String,
    name: String,
    email: String,
    //skills: [String],
    //location: String,
    //years_experience: Number,
    //education: [{
    //  degree: String,
    //  major: String,
    //  school: String,
    //  graduation_year: Number
    //}],
    //certifications: [String],
    //resume_text: String,
    //createdAt: { type: Date, default: Date.now }
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;