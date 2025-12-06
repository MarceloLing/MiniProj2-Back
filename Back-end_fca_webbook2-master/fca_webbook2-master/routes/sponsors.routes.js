
console.log("Sponsor routes loaded");

// routes/sponsor.routes.js
const express = require('express');
let router = express.Router();
const SponsorController = require('../controllers/sponsor.controller');
const AuthController = require("../controllers/auth.controller");
const { body, param } = require('express-validator');
//AuthController.checkAuth,
router.route('/')
    .get( SponsorController.get)
    .post(AuthController.checkAuth, [
        body('nome').isString(),
        body('tipo').isString(),
        body('email').optional().isEmail(),
        body('telefone').optional().isString(),
        body('website').optional().isURL()
    ], SponsorController.create);

router.route('/activate/:id')
    .put(AuthController.checkAuth, [param("id").isMongoId()], SponsorController.activate);

router.route('/deactivate/:id')
    .put(AuthController.checkAuth, [param("id").isMongoId()], SponsorController.deactivate);

router.route('/:id')
    .get(AuthController.checkAuth, [param("id").isMongoId()], SponsorController.getOne)
    .put(AuthController.checkAuth, [param("id").isMongoId()], SponsorController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], SponsorController.delete);

module.exports = router;
