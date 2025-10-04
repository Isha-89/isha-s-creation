const express = require('express');
const router = express.Router();

const controller = require('../Controllers/index');

// Get all cakes
router.get("/cakes", controller.getAllCake);

// Get cake by ID
router.get('/cakes/:id', controller.getCakeById);

// Get cakes by City
router.get('/cakes/city/:city', controller.getCakeByCity);

// Get cakes by Price
router.get('/cakes/price/:price', controller.getCakeByPrice);

// Get cakes by Name
router.get('/cakes/name/:name', controller.getCakeByName);

// Get cake details by ID
router.get('/cakes/details/:id', controller.getCakeByDetails);

// Get cakes by category
router.get('/cakes/category/:category', controller.getCakeByCategory);

// Get cake types
router.get('/caketype', controller.getCakeType);

router.post("/signup", controller.signup);

router.post("/login", controller.login);

module.exports = router;
