import mongoose from 'mongoose'

const QuizSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  title: { type: String, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema)
