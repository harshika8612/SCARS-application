import mongoose from 'mongoose'

const QuizAttemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  score: { type: Number, required: true },
  total_questions: { type: Number, required: true },
  answers: { type: Object, required: true },
  completedAt: { type: Date, default: Date.now },
})

export default mongoose.models.QuizAttempt || mongoose.model('QuizAttempt', QuizAttemptSchema)
