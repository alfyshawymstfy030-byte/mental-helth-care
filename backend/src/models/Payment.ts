import mongoose from 'mongoose';

const PaymentSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true 
  },
  sessionId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Session',
    index: true 
  },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  status: { 
    type: String, 
    enum: ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'], 
    default: 'PENDING',
    index: true 
  },
  paymentMethod: String,
  transactionId: { type: String, unique: true, sparse: true },
  billingDetails: {
    address: String,
    city: String,
    country: String
  }
}, { 
  timestamps: true 
});

export const Payment = mongoose.model('Payment', PaymentSchema);
