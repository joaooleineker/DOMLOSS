import { Request, Response } from 'express';
import Waste from '../models/Waste';

// Tipos para as requisições da balança
interface ScaleRequest {
  category: string;
  weight: number;
  date: string;
}

export const WasteController = {
  // Endpoint para receber dados da balança
  async recordWaste(req: Request<{}, {}, ScaleRequest>, res: Response) {
    try {
      const { category, weight, date } = req.body;
      const waste = await Waste.create({
        category,
        weight,
        date: new Date(date)
      });
      return res.status(201).json(waste);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Buscar desperdício por período
  async getWasteByPeriod(req: Request, res: Response) {
    try {
      const { startDate, endDate, category } = req.query;
      const query: any = {};

      if (startDate && endDate) {
        query.date = {
          $gte: new Date(startDate as string),
          $lte: new Date(endDate as string)
        };
      }

      if (category) {
        query.category = category;
      }

      const waste = await Waste.find(query).sort({ date: 1 });
      return res.json(waste);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Buscar total de desperdício por categoria
  async getWasteByCategory(req: Request, res: Response) {
    try {
      const waste = await Waste.aggregate([
        {
          $group: {
            _id: '$category',
            totalWeight: { $sum: '$weight' }
          }
        }
      ]);
      return res.json(waste);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Buscar dias com mais desperdício
  async getHighWasteDays(req: Request, res: Response) {
    try {
      const waste = await Waste.aggregate([
        {
          $group: {
            _id: {
              date: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }
            },
            totalWeight: { $sum: '$weight' }
          }
        },
        { $sort: { totalWeight: -1 } },
        { $limit: 10 }
      ]);
      return res.json(waste);
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
};