const router = require("express").Router();

router.get("/", (req, res, next) => {
  res.json("All good in here");
});

router.get("/test", (req, res) => {
  res.json("Test successful");
});

module.exports = router;
