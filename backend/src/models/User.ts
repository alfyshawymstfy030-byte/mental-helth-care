import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, index: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  firstName: String,
  lastName: String,
  phoneNumber: String,
  profilePictureUrl: String,
  role: { 
    type: String, 
    enum: ['PATIENT', 'THERAPIST', 'ADMIN'], 
    default: 'PATIENT',
    index: true 
  },
  
  // Patient Profile Data
  patientProfile: {
    age: Number,
    gender: String,
    residence: { type: String, index: true },
    preferredLanguage: String,
    therapyGoals: String,
    preferredTherapistGender: String,
    mentalHealthInterests: [String]
  },
  
  // Therapist Profile Data
  therapistProfile: {
    specialization: { type: String, index: true },
    licenseNumber: String,
    yearsOfExperience: Number,
    languagesSpoken: [String],
    sessionPrice: { type: Number, default: 0 },
    bio: String,
    residence: { type: String, index: true },
    
    // Identity Verification Documents
    idCardFrontUrl: String,
    idCardBackUrl: String,
    passportUrl: String,
    degreeUrl: String,
    
    isApproved: { type: Boolean, default: false, index: true }
  }
}, { 
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Virtual for full name or other helper methods can be added here
UserSchema.virtual('fullName').get(function() {
  return this.username; // Or add first/last name fields if needed
});

export const User = mongoose.model('User', UserSchema);
