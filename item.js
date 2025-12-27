const express = require("express");
const router = express.Router();

let items = [
  { id: 1, name: "Diamond ML 86", price: 20000 },
  { id: 2, name: "UC PUBG 60", price: 15000 },
  { id: 3, name: "Akun FF Sultan", price: 500000 }
];

router.get("/", (req, res) => res.json(items));
router.get("/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  res.json(item);
});

module.exports = router;