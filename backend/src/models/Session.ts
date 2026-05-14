import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema({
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
  startTime: { type: Date, required: true, index: true },
  endTime: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'], 
    default: 'SCHEDULED',
    index: true 
  },
  sessionType: { 
    type: String, 
    enum: ['VIDEO', 'VOICE', 'CHAT'], 
    default: 'VIDEO' 
  },
  meetingLink: String,
  notes: String,
  price: { type: Number, required: true }
}, { 
  timestamps: true 
});

export const Session = mongoose.model('Session', SessionSchema);
