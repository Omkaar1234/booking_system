const express = require("express");

const {
  getExperts,
  getSingleExpert
} = require("../controllers/expertController");

const router = express.Router();

router.get("/", getExperts);
router.get("/:id", getSingleExpert);

module.exports = router;