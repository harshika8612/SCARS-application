import mongoose from 'mongoose'

const ConceptSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['not_started', 'learning', 'understood', 'mastered'], default: 'not_started' },
  notes: String,
  resources: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export default mongoose.models.Concept || mongoose.model('Concept', ConceptSchema)
