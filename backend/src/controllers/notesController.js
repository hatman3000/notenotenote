const Note = require('../models/Note');

async function listNotes(req, res) {
  const notes = await Note.find({ owner: req.userId }).sort({ updatedAt: -1 });
  res.json({ notes });
}

async function getNote(req, res) {
  const note = await Note.findOne({ _id: req.params.id, owner: req.userId });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ note });
}

async function createNote(req, res) {
  const { title = '', content = '' } = req.body;
  const note = await Note.create({ owner: req.userId, title, content });
  res.status(201).json({ note });
}

async function updateNote(req, res) {
  const { title, content } = req.body;
  const update = {};
  if (title !== undefined) update.title = title;
  if (content !== undefined) update.content = content;

  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    update,
    { new: true, runValidators: true }
  );
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ note });
}

async function deleteNote(req, res) {
  const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ message: 'Note deleted' });
}

module.exports = { listNotes, getNote, createNote, updateNote, deleteNote };
