const express = require("express");
const router = express.Router();

router.get("/add", (req, res) => {
  res.send("Add contact API working");
});

const {
  addContact,
  getContacts,
  updateContact,
  deleteContact
} = require("../controllers/contactController");




router.post("/add", addContact);
router.get("/", getContacts);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);




module.exports = router;
