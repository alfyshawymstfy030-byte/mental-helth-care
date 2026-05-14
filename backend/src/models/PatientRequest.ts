import mongoose from 'mongoose';

const PatientRequestSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: String, // e.g., Anxiety, Depression, Relationship
  severity: { 
    type: String, 
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    default: 'MEDIUM'
  },
  status: { 
    type: String, 
    enum: ['OPEN', 'PENDING', 'ASSIGNED', 'CLOSED'], 
    default: 'OPEN',
    index: true 
  },
  interestedTherapists: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }],
  assignedTherapistId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }
}, { 
  timestamps: true 
});

export const PatientRequest = mongoose.model('PatientRequest', PatientRequestSchema);
