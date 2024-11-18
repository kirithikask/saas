import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/User';
import { Organization } from '../models/Organization';

export async function register(req: Request, res: Response) {
  const { name, email, password, orgName } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409).json({ message: 'Email already registered' });
    return;
  }

  const org = await Organization.create({
    name: orgName,
    webhookSecret: uuidv4(),
  });

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashed,
    role: 'owner',
    organizationId: org._id,
  });

  const token = jwt.sign(
    { userId: user._id, organizationId: org._id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.status(201).json({ token, user: { id: user._id, name, email, role: user.role } });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const token = jwt.sign(
    { userId: user._id, organizationId: user.organizationId, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
}

export async function getMe(req: Request, res: Response) {
  const user = await User.findById(req.user!.userId).select('-password');
  res.json(user);
}
