// any authenticated user can view, update, or delete any note, we don't want that

import mongoose, { Schema } from "mongoose";

// This is the model you will be modifying
const noteSchema = new Schema({

  user: {
  type: Schema.Types.ObjectId,
  ref: 'User',
  required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Note = mongoose.model("Note", noteSchema);

export default Note;
