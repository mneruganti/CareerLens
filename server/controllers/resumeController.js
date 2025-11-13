const Resume = require('../models/Resume.js');

const extract = {};

extract.addResume = async (req, res) => {
    try {
        const {name, email, uniqueID} = req.body;

        const newResume = new Resume({
            uniqueID,
            name, 
            email
        });

        await newResume.save();

        res.status(201).json({ message: 'Resume saved successfully', data: newResume });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }

}