
console.log("Experts routes loaded");

// routes/experts.routes.js
const express = require('express');
let router = express.Router();
const ExpertsController = require('../controllers/experts.controller');
const AuthController = require("../controllers/auth.controller");
const { body, param } = require('express-validator');
//AuthController.checkAuth,
router.route('/')
    .get( ExpertsController.get)
    .post(AuthController.checkAuth, [
        body('nome').isString(),
        body('especialidade').isString(),
        body('email').optional().isEmail(),
        body('telefone').optional().isString(),
        body('website').optional().isURL(),
        body('biografia').optional().isString()
    ], ExpertsController.create);

router.route('/activate/:id')
    .put(AuthController.checkAuth, [param("id").isMongoId()], ExpertsController.activate);

router.route('/deactivate/:id')
    .put(AuthController.checkAuth, [param("id").isMongoId()], ExpertsController.deactivate);

router.route('/:id')
    .get(AuthController.checkAuth, [param("id").isMongoId()], ExpertsController.getOne)
    .put(AuthController.checkAuth, [param("id").isMongoId()], ExpertsController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], ExpertsController.delete);

module.exports = router;
