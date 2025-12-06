// controllers/sponsor.controller.js
const Sponsor = require('../models/sponsor.model'); 
const {
    validationResult
} = require('express-validator'); 
const JWT = require("jsonwebtoken");
const CONFIG = require("../config/config");


 
 
module.exports = {

    // GET todos
    async get(req, res) {
        try {
            let sponsors = await Sponsor.find({ });
            res.json(sponsors);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // GET um 
    async getOne(req, res) {
        try {
            let sponsor = await Sponsor.findById(req.params.id);
            res.json(sponsor);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // CRiar
    async create(req, res) {
        try {
            let sponsor = new Sponsor(req.body);
            await sponsor.save();
            res.json({ message: "Sponsor criado", sponsor });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // actualizar
    async update(req, res) {
        try {
            let sponsor = await Sponsor.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.json({ message: "Sponsor atualizado", sponsor });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // DELETAR
    async delete(req, res) {
        try {
            await Sponsor.findByIdAndDelete(req.params.id);
            res.json({ message: "Sponsor eliminado" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // ACTIVAR
    async activate(req, res) {
        try {
            let s = await Sponsor.findByIdAndUpdate(req.params.id, { active: true }, { new: true });
            res.json(s);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // DEACTIVAR
    async deactivate(req, res) {
        try {
            let s = await Sponsor.findByIdAndUpdate(req.params.id, { active: false }, { new: true });
            res.json(s);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};
 