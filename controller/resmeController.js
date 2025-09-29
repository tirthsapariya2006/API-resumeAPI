const resumeModel = require('../model/resumeModel');
const mongoose = require('mongoose');

exports.createResume = async (req, res) => {
    try {
        const resume = new resumeModel(req.body);
        await resume.save();
        res.status(201).send(resume);
    } catch (error) {
        res.satus(400).send(error);
    }
};

exports.getResume = async (req, res) => {
    try {
        const resume = await resumeModel.findById(req.params.id);
        if (!resume) {
            return res.status(404).send();
        }
        res.send(resume);
    } catch (error) {
        res.status(500).send(error);
    }
};

exports.updateResume = async (req, res) => {
    try {
        const resume = await resumeModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!resume) {
            return res.status(404).send();
        }
        res.send(resume);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.deleteResume = async (req, res) => {
    try {
        const resume = await resumeModel.findByIdAndDelete(req.params.id);
        if (!resume) {
            return res.status(404).send();
        }
        res.send(resume);
    } catch (error) {
        res.status(500).senfd(error);
    }
};
