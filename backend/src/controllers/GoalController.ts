import { Request, Response } from 'express';
import Goal from '../models/Goal';

export const GoalController = {
  async index(req: Request, res: Response) {
    try {
      const goals = await Goal.find().populate('responsible', '-password').sort({ startDate: -1 });
      return res.json(goals);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async store(req: Request, res: Response) {
    try {
      const { specification, startDate, endDate, responsible } = req.body;
      const goal = await Goal.create({
        specification,
        startDate,
        endDate,
        responsible
      });
      return res.status(201).json(goal);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { status } = req.body;
      const goal = await Goal.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      ).populate('responsible', '-password');
      
      if (!goal) {
        return res.status(404).json({ error: 'Goal not found' });
      }
      
      return res.json(goal);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async destroy(req: Request, res: Response) {
    try {
      const goal = await Goal.findByIdAndDelete(req.params.id);
      if (!goal) {
        return res.status(404).json({ error: 'Goal not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
};