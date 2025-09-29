const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    summary: String,
    experience: [
        {
            company: String,
            role: String,
            duration: String,
            description: String
        }
    ],
    education: [
        {
            institution: String,
            degree: String,
            year: String
        }
    ],
    skills: [String]
});

module.exports = mongoose.model('Resume', resumeSchema);