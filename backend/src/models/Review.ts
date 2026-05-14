import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  therapistId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  sessionId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Session',
    unique: true // One review per session
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5,
    index: true 
  },
  comment: String,
  isPublic: { type: Boolean, default: true }
}, { 
  timestamps: true 
});

export const Review = mongoose.model('Review', ReviewSchema);
