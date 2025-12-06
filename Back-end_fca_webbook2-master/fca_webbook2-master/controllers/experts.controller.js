// controllers/expert.controller.js
const Experts = require('../models/experts.model'); 
const {
    validationResult
} = require('express-validator'); 
const JWT = require("jsonwebtoken");
const CONFIG = require("../config/config");


 
 
module.exports = {

    // GET todos
    async get(req, res) {
        try {
            let experts = await Experts.find({ });
            res.json(experts);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // GET um 
    async getOne(req, res) {
        try {
            let experts = await Experts.findById(req.params.id);
            res.json(experts);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // CRiar
    async create(req, res) {
        try {
            let experts = new Experts(req.body);
            await experts.save();
            res.json({ message: "expert criado", experts });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // actualizar
    async update(req, res) {
        try {
            let experts = await Experts.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.json({ message: "expert atualizado", experts });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // DELETAR
    async delete(req, res) {
        try {
            await Experts.findByIdAndDelete(req.params.id);
            res.json({ message: "Expert eliminado" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // ACTIVAR
    async activate(req, res) {
        try {
            let s = await Experts.findByIdAndUpdate(req.params.id, { active: true }, { new: true });
            res.json(s);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // DEACTIVAR
    async deactivate(req, res) {
        try {
            let s = await Experts.findByIdAndUpdate(req.params.id, { active: false }, { new: true });
            res.json(s);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};
 