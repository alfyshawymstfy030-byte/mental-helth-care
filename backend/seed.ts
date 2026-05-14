import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from './src/models/User';
import { Session } from './src/models/Session';
import { Payment } from './src/models/Payment';
import { Review } from './src/models/Review';

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  
  // Clear existing data
  await User.deleteMany({});
  await Session.deleteMany({});
  await Payment.deleteMany({});
  await Review.deleteMany({});

  const hashedPassword = await bcrypt.hash('password123', 10);
  
  // Create Admin
  await User.create({
    username: 'admin',
    email: 'admin@example.com',
    password: hashedPassword,
    role: 'ADMIN'
  });

  // Create Patient
  const patient = await User.create({
    username: 'demo_user',
    email: 'demo@example.com',
    password: hashedPassword,
    role: 'PATIENT',
    patientProfile: {
      age: 25,
      gender: 'Male',
      residence: 'Egypt',
      therapyGoals: 'Improving mental clarity and managing stress',
      preferredLanguage: 'English'
    }
  });

  // Create Therapist
  const therapist = await User.create({
    username: 'dr_smith',
    email: 'therapist@example.com',
    password: hashedPassword,
    role: 'THERAPIST',
    therapistProfile: {
      specialization: 'Clinical Psychologist',
      licenseNumber: 'PSY123456',
      yearsOfExperience: 12,
      residence: 'Egypt',
      sessionPrice: 120,
      bio: 'Expert in CBT and mindfulness-based stress reduction.',
      isApproved: true,
      languagesSpoken: ['English', 'Spanish'],
      idCardFrontUrl: 'https://placehold.co/600x400?text=ID+Front',
      idCardBackUrl: 'https://placehold.co/600x400?text=ID+Back',
      degreeUrl: 'https://placehold.co/600x400?text=Medical+Degree'
    }
  });
  
  // Create Pending Therapist (Egypt)
  await User.create({
    username: 'dr_johnson',
    email: 'johnson@example.com',
    password: hashedPassword,
    role: 'THERAPIST',
    therapistProfile: {
      specialization: 'Trauma Specialist',
      licenseNumber: 'TX998877',
      yearsOfExperience: 8,
      residence: 'Egypt',
      sessionPrice: 110,
      bio: 'Helping individuals overcome trauma through specialized therapy.',
      isApproved: false,
      idCardFrontUrl: 'https://placehold.co/600x400?text=ID+Front',
      idCardBackUrl: 'https://placehold.co/600x400?text=ID+Back',
      degreeUrl: 'https://placehold.co/600x400?text=Degree'
    }
  });

  // Create Pending Therapist (International - UAE)
  await User.create({
    username: 'dr_hamad',
    email: 'hamad@example.com',
    password: hashedPassword,
    role: 'THERAPIST',
    therapistProfile: {
      specialization: 'Anxiety Expert',
      licenseNumber: 'UAE-4433',
      yearsOfExperience: 15,
      residence: 'UAE',
      sessionPrice: 200,
      bio: 'Providing expert care for anxiety disorders in the Gulf region.',
      isApproved: false,
      idCardFrontUrl: 'https://placehold.co/600x400?text=UAE+ID+Front',
      idCardBackUrl: 'https://placehold.co/600x400?text=UAE+ID+Back',
      passportUrl: 'https://placehold.co/600x400?text=Passport',
      degreeUrl: 'https://placehold.co/600x400?text=Degree'
    }
  });

  // Create Session
  const startTime = new Date(Date.now() + 86400000); // Tomorrow
  const endTime = new Date(startTime.getTime() + (60 * 60 * 1000)); // +1 hour
  const session = await Session.create({
    patientId: patient._id,
    therapistId: therapist._id,
    startTime: startTime,
    endTime: endTime,
    status: 'SCHEDULED',
    sessionType: 'VIDEO',
    price: 120
  });

  // Create Payment
  await Payment.create({
    userId: patient._id,
    sessionId: session._id,
    amount: 120,
    status: 'COMPLETED',
    paymentMethod: 'Credit Card',
    transactionId: 'TXN_' + Math.random().toString(36).substr(2, 9),
    billingDetails: {
      country: 'Egypt',
      city: 'Cairo'
    }
  });

  // Create Review
  await Review.create({
    patientId: patient._id,
    therapistId: therapist._id,
    sessionId: session._id,
    rating: 5,
    comment: 'Very helpful and professional session.',
    isPublic: true
  });

  console.log('MongoDB Seed successful: Organized data populated');
  process.exit();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
