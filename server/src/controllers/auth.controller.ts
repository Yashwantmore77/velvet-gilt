import { Request, Response } from 'express';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { z, ZodError } from 'zod';


// ─── Validation Schemas ───────────────────────────────────────────────

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required').trim(),
  lastName: z.string().min(1, 'Last name is required').trim(),
  email: z.string().email('Invalid email format').trim().toLowerCase(),
  username: z.string().min(3, 'Username must be at least 3 characters').trim().toLowerCase(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format').trim().toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

const updateProfileSchema = z.object({
  firstName: z.string().min(1).trim().optional(),
  lastName: z.string().min(1).trim().optional(),
  username: z.string().min(3).trim().toLowerCase().optional(),
  phone: z.string().optional(),
  image: z.string().url().optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

// ─── Helpers ──────────────────────────────────────────────────────────

/** Formats a user document into the safe response shape (no password). */
const formatUserResponse = (user: any) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  username: user.username,
  image: user.image,
  role: user.role,
  phone: user.phone,
  displayName: `${user.firstName} ${user.lastName}`,
  addresses: user.addresses,
  createdAt: user.createdAt,
});

// ─── Controllers ──────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Create a new user account.
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = registerSchema.parse(req.body);

    // Check if email or username already exists
    const existingUser = await User.findOne({
      $or: [{ email: data.email }, { username: data.username }],
    });

    if (existingUser) {
      const field = existingUser.email === data.email ? 'email' : 'username';
      res.status(400).json({ message: `An account with this ${field} already exists.` });
      return;
    }

    const user = await User.create(data);
    const token = generateToken(user._id.toString(), user.role);

    res.status(201).json({
      message: 'Welcome to the Velvet & Gilt family.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: error.issues.map((e: z.ZodIssue) => e.message).join(', '),
      });
      return;
    }
    throw error;
  }
};

/**
 * POST /api/auth/login
 * Authenticate CUSTOMER and return token.
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email }).select('+password');

    if (!user) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    // Role-based restriction: Only customers allowed here
    if (user.role !== 'customer') {
      res.status(403).json({ 
        message: 'This access point is reserved for Private Clients. Please use the appropriate portal.' 
      });
      return;
    }

    const isMatch = await user.matchPassword(data.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    const token = generateToken(user._id.toString(), user.role);

    res.json({
      message: `Welcome back, ${user.firstName}.`,
      token,
      user: formatUserResponse(user),
    });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: error.issues.map((e: z.ZodIssue) => e.message).join(', '),
      });
      return;
    }
    throw error;
  }
};

/**
 * POST /api/auth/admin-login
 * Authenticate ADMIN and return token.
 */
export const adminLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email }).select('+password');

    if (!user) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }

    // Role-based restriction: Only admins allowed here
    if (user.role !== 'admin') {
      res.status(403).json({ 
        message: 'Access denied. Administrative privileges required.' 
      });
      return;
    }

    const isMatch = await user.matchPassword(data.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }

    const token = generateToken(user._id.toString(), user.role);

    res.json({
      message: 'Administrative session established.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: error.issues.map((e: z.ZodIssue) => e.message).join(', '),
      });
      return;
    }
    throw error;
  }
};

/**
 * GET /api/auth/me
 * Get the currently authenticated user's profile.
 */
export const getMe = async (req: Request, res: Response): Promise<void> => {
  const user = await User.findById(req.user!._id);

  if (!user) {
    res.status(404).json({ message: 'User not found.' });
    return;
  }

  res.json({ user: formatUserResponse(user) });
};

/**
 * PUT /api/auth/profile
 * Update the authenticated user's profile.
 */
export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = updateProfileSchema.parse(req.body);
    const user = await User.findById(req.user!._id);

    if (!user) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    // Check username uniqueness if changing
    if (data.username && data.username !== user.username) {
      const existing = await User.findOne({ username: data.username });
      if (existing) {
        res.status(400).json({ message: 'This username is already taken.' });
        return;
      }
    }

    if (data.firstName) user.firstName = data.firstName;
    if (data.lastName) user.lastName = data.lastName;
    if (data.username) user.username = data.username;
    if (data.phone !== undefined) user.phone = data.phone;
    if (data.image) user.image = data.image;

    await user.save();

    res.json({
      message: 'Profile updated successfully.',
      user: formatUserResponse(user),
    });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: error.issues.map((e: z.ZodIssue) => e.message).join(', '),
      });
      return;
    }
    throw error;
  }
};

/**
 * PUT /api/auth/password
 * Change the authenticated user's password.
 */
export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = changePasswordSchema.parse(req.body);
    const user = await User.findById(req.user!._id).select('+password');

    if (!user) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    const isMatch = await user.matchPassword(data.currentPassword);
    if (!isMatch) {
      res.status(401).json({ message: 'Current password is incorrect.' });
      return;
    }

    user.password = data.newPassword;
    await user.save(); // pre-save hook will hash it

    res.json({ message: 'Password changed successfully.' });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: error.issues.map((e: z.ZodIssue) => e.message).join(', '),
      });
      return;
    }
    throw error;
  }
};
