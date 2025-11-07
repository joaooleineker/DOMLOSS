import mongoose from 'mongoose';

export interface IWaste extends mongoose.Document {
  category: FoodCategory;
  weight: number;
  date: Date;
}

export enum FoodCategory {
  GRAINS = 'grãos',
  PROTEIN = 'proteina',
  VEGETABLES = 'verduras'
}

const WasteSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: Object.values(FoodCategory),
    required: true
  },
  weight: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    required: true
  }
});

export default mongoose.model<IWaste>('Waste', WasteSchema);