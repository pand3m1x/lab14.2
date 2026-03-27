import express from 'express'

const router = express.Router()

import Note from '../models/Notes.js'
import { authMiddleware } from '../utils/auth.js'
 
// Apply authMiddleware to all routes in this file
router.use(authMiddleware);
 
// GET /api/notes - Get all notes for the logged-in user [x]
// THIS IS THE ROUTE THAT CURRENTLY HAS THE FLAW
router.get('/', async (req, res) => {
  // This currently finds all notes in the database.
  // It should only find notes owned by the logged in user. [x]
  try {
    console.log(req.user)
    const notes = await Note.find({ user:req.user._id })
                            // .populate('user')
    res.json(notes);
  } catch (err) {
    res.status(500).json(err);
  }
});
 
// POST /api/notes - Create a new note [x]
router.post('/', async (req, res) => {
  try {
    const note = await Note.create({
      ...req.body,
      // The user ID needs to be added here
      user: req.user._id
    });
    res.status(201).json(note);
    console.log("posted")
  } catch (err) {
    res.status(400).json(err);
  }
});
 
// PUT /api/notes/:id - Update a note (:id note id this case) [x]
router.put('/:id', async (req, res) => {

  try {

    const newDoc = req.body
    newDoc.user = req.user._id

    // This needs an authorization check
    const checkNote = await Note.findById(req.params.id)
    
    if(checkNote.user == req.user._id) {
    const note = await Note.findByIdAndUpdate(req.params.id, newDoc, { new: true });

    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
      return res.json(note); }
      return res.status(403).json({ message: "This note can't be edited by you!" });

  } catch (err) {

    res.status(500).json(err);

  }
});
 
// DELETE /api/notes/:id - Delete a note (:id note id this case) [x]
router.delete('/:id', async (req, res) => {

  try {
    
    const newDoc = req.body
    newDoc.user = req.user._id
    
    // This needs an authorization check
    const checkNote = await Note.findById(req.params.id)

    if(checkNote.user == req.user._id) {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {

      return res.status(404).json({ message: 'No note found with this id!' });

    }

    return res.json({ message: 'Note deleted!' });
  }
  return res.status(403).json({ message: "This note can't be deleted by you!" });

  } catch (err) {

    res.status(500).json(err);
    console.log("deleted")

  }
});
 
export default router