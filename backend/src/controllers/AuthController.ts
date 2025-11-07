import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

export const AuthController = {
  async login(req: Request, res: Response) {
    try {
      const { login, password } = req.body;
      
      const user = await User.findOne({ login });
      if (!user) {
        return res.status(401).json({ error: 'User not found' });
      }

      const isValidPassword = await user.comparePassword(password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid password' });
      }

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '1d' }
      );

      return res.json({
        token,
        user: {
          id: user._id,
          login: user.login,
          role: user.role
        }
      });
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async register(req: Request, res: Response) {
    try {
      const { login, password, role } = req.body;
      
      const userExists = await User.findOne({ login });
      if (userExists) {
        return res.status(400).json({ error: 'User already exists' });
      }

      const user = await User.create({
        login,
        password,
        role
      });

      const userResponse = {
        id: user._id,
        login: user.login,
        role: user.role
      };

      return res.status(201).json(userResponse);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
};