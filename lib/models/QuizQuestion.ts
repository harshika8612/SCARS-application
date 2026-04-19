import mongoose from 'mongoose'

const QuizQuestionSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  concept: { type: mongoose.Schema.Types.ObjectId, ref: 'Concept' },
  question_text: { type: String, required: true },
  options: [{ type: String, required: true }],
  correct_answer: { type: Number, required: true },
  explanation: String,
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.QuizQuestion || mongoose.model('QuizQuestion', QuizQuestionSchema)
