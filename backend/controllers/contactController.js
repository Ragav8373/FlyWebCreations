// const Contact = require('../models/Contact');

// const submitContactForm = async (req, res) => {
//   try {
//     const contact = new Contact(req.body);
//     await contact.save();
//     res.status(200).json({ message: "Contact form submitted successfully!" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to submit contact form." });
//   }
// };

// module.exports = { submitContactForm };

const Contact = require('../models/Contact');

// Existing public form submission
const submitContactForm = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    res.status(200).json({
      message: "Contact form submitted successfully!"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to submit contact form."
    });
  }
};

// Get contact messages for admin
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch contacts." });
  }
};

module.exports = { submitContactForm, getContacts };