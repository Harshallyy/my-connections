const Contact = require("../models/Contact");

const addContact = async (req, res) => {
  const { name, number } = req.body;

  if (!name || !number) {
    return res.status(400).json({ message: "Name and number required" });
  }

  try {
    const contact = new Contact({
      name,
      number
    });

    await contact.save();

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateContact = async (req, res) => {
  const { id } = req.params;
  const { name, number, email } = req.body;

  try {
    const contact = await Contact.findByIdAndUpdate(
      id,
      { name, number, email },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteContact = async (req, res) => {
  const { id } = req.params;

  try {
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({ message: "Contact deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  addContact,
  getContacts,
  updateContact,
  deleteContact
};
