import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  senderId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  receiverId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  content: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  attachments: [String]
}, { 
  timestamps: true 
});

export const Message = mongoose.model('Message', MessageSchema);
