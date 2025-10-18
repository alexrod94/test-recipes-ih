const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({
    message: "Everything was okay",
    user: {
      id: 1,
      name: "test",
    },
  });
});

module.exports = router;
