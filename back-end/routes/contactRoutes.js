const express = require("express");
const router = express.Router();
const { enviarContacto } = require("../controllers/contactController");

router.post("/", enviarContacto);

module.exports = router;
