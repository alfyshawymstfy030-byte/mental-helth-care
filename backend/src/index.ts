import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { User } from './models/User';
import { Session } from './models/Session';
import { Payment } from './models/Payment';
import { Review } from './models/Review';
import { Message } from './models/Message';
import { PatientRequest } from './models/PatientRequest';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

app.use(cors());
app.use(express.json());

// Serve uploads static folder
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
app.use('/uploads', express.static(uploadsDir));

// Multer Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Database Connection
mongoose.connect(process.env.MONGODB_URI!)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.json({ message: 'Mental Health Platform API is running' });
});

// File Upload Endpoint
app.post('/api/upload/', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ detail: 'No file uploaded' });
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// --- AUTH ROUTES ---

// Register Patient
app.post('/api/auth/register/patient/', async (req, res) => {
  const { username, email, password, age, gender, goals, residence } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      username,
      email,
      password: hashedPassword,
      role: 'PATIENT',
      patientProfile: { age, gender, therapyGoals: goals, residence }
    });
    await user.save();
    res.status(201).json({ message: 'Patient registered' });
  } catch (err) {
    res.status(400).json({ detail: 'User already exists or invalid data' });
  }
});

// Register Therapist
app.post('/api/auth/register/therapist/', async (req, res) => {
  const { 
    username, email, password, specialization, license, experience, price, bio, 
    residence, idCardFrontUrl, idCardBackUrl, passportUrl, degreeUrl 
  } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      username,
      email,
      password: hashedPassword,
      role: 'THERAPIST',
      therapistProfile: {
        specialization,
        licenseNumber: license,
        yearsOfExperience: experience,
        sessionPrice: price,
        bio,
        residence,
        idCardFrontUrl,
        idCardBackUrl,
        passportUrl,
        degreeUrl,
        isApproved: false
      }
    });
    await user.save();
    res.status(201).json({ message: 'Therapist application submitted' });
  } catch (err) {
    res.status(400).json({ detail: 'Registration failed' });
  }
});

// Login
app.post('/api/auth/login/', async (req: any, res: any) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ $or: [{ username }, { email: username }] });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ detail: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { user_id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.json({
      access: token,
      user: { 
        id: user._id, 
        username: user.username, 
        email: user.email, 
        role: user.role,
        isApproved: user.role === 'THERAPIST' ? user.therapistProfile?.isApproved : true
      }
    });
  } catch (err) {
    res.status(500).json({ detail: 'Login error' });
  }
});

// Update Profile
app.put('/api/auth/profile/:id/', async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber, profilePictureUrl, ...rest } = req.body;
    const updateData = {
      firstName,
      lastName,
      phoneNumber,
      profilePictureUrl,
      ...rest
    };
    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(user);
  } catch (err) {
    res.status(400).json({ detail: 'Profile update failed' });
  }
});

// --- THERAPIST ROUTES ---

// Get Approved Therapists
app.get('/api/auth/therapists/', async (req, res) => {
  try {
    const therapists = await User.find({ role: 'THERAPIST', 'therapistProfile.isApproved': true });
    const formatted = therapists.map(t => ({
      id: t._id,
      user: { first_name: t.username, last_name: '' },
      specialization: t.therapistProfile?.specialization,
      years_of_experience: t.therapistProfile?.yearsOfExperience,
      session_price: t.therapistProfile?.sessionPrice,
      bio: t.therapistProfile?.bio,
      residence: t.therapistProfile?.residence
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ detail: 'Error' });
  }
});

// Admin: Pending
app.get('/api/auth/admin/therapists/pending/', async (req, res) => {
  try {
    const pending = await User.find({ role: 'THERAPIST', 'therapistProfile.isApproved': false });
    res.json(pending.map(p => ({
      id: p._id,
      user: { first_name: p.username, last_name: '', email: p.email },
      specialization: p.therapistProfile?.specialization,
      license_number: p.therapistProfile?.licenseNumber,
      years_of_experience: p.therapistProfile?.yearsOfExperience,
      session_price: p.therapistProfile?.sessionPrice,
      bio: p.therapistProfile?.bio,
      residence: p.therapistProfile?.residence,
      id_card_front_url: p.therapistProfile?.idCardFrontUrl,
      id_card_back_url: p.therapistProfile?.idCardBackUrl,
      passport_url: p.therapistProfile?.passportUrl,
      degree_url: p.therapistProfile?.degreeUrl,
      is_approved: false
    })));
  } catch (err) {
    res.status(500).json({ detail: 'Error' });
  }
});

// Admin: Approve
app.post('/api/auth/admin/therapists/:id/approve/', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { 'therapistProfile.isApproved': true });
    res.json({ message: 'Approved' });
  } catch (err) {
    res.status(400).json({ detail: 'Approval failed' });
  }
});

// Admin: Reject
app.post('/api/auth/admin/therapists/:id/reject/', async (req, res) => {
  try {
    // We can either delete the user or mark them as rejected.
    // For now, let's just delete to keep it simple, or we could add a 'isRejected' field.
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Rejected and removed' });
  } catch (err) {
    res.status(400).json({ detail: 'Rejection failed' });
  }
});

// Admin: All Payments
app.get('/api/auth/admin/payments/', async (req, res) => {
  try {
    const payments = await Payment.find().populate('userId', 'username email');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ detail: 'Error fetching all payments' });
  }
});

// --- PAYMENT ROUTES ---

// Create Payment
app.post('/api/payments/', async (req, res) => {
  try {
    const payment = new Payment(req.body);
    await payment.save();
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ detail: 'Payment processing failed' });
  }
});

// Get User Payments
app.get('/api/payments/user/:userId/', async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.params.userId });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ detail: 'Error fetching payments' });
  }
});

// --- SESSION/APPOINTMENT ROUTES ---

// Schedule Session
app.post('/api/sessions/', async (req, res) => {
  try {
    const session = new Session(req.body);
    await session.save();
    res.status(201).json(session);
  } catch (err) {
    res.status(400).json({ detail: 'Scheduling failed' });
  }
});

// Get User Sessions
app.get('/api/sessions/user/:userId/', async (req, res) => {
  try {
    const sessions = await Session.find({ 
      $or: [{ patientId: req.params.userId }, { therapistId: req.params.userId }] 
    }).populate('patientId therapistId', 'username email');
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ detail: 'Error fetching sessions' });
  }
});

// --- MESSAGING ROUTES ---

// Send Message
app.post('/api/messages/', async (req, res) => {
  try {
    const message = new Message(req.body);
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ detail: 'Message send failed' });
  }
});

// Get Messages between two users
app.get('/api/messages/:user1/:user2/', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.user1, receiverId: req.params.user2 },
        { senderId: req.params.user2, receiverId: req.params.user1 }
      ]
    }).sort('createdAt');
    res.json(messages);
  } catch (err) {
    res.status(500).json({ detail: 'Error fetching messages' });
  }
});

// --- PATIENT REQUEST ROUTES ---

// Create Request (Patient)
app.post('/api/patient-requests/', async (req, res) => {
  try {
    const request = new PatientRequest(req.body);
    await request.save();
    res.status(201).json(request);
  } catch (err) {
    res.status(400).json({ detail: 'Request creation failed' });
  }
});

// Get All Open Requests (Therapists)
app.get('/api/patient-requests/open/', async (req, res) => {
  try {
    const requests = await PatientRequest.find({ status: 'OPEN' }).populate('patientId', 'username firstName lastName residence');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ detail: 'Error fetching requests' });
  }
});

// Interest in Request (Therapist)
app.post('/api/patient-requests/:id/interest/', async (req, res) => {
  try {
    const { therapistId } = req.body;
    await PatientRequest.findByIdAndUpdate(req.params.id, {
      $addToSet: { interestedTherapists: therapistId }
    });
    res.json({ message: 'Interest registered' });
  } catch (err) {
    res.status(400).json({ detail: 'Failed to register interest' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
