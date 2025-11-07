import mongoose from 'mongoose';
import { IUser } from './User';

export interface IGoal extends mongoose.Document {
  specification: string;
  status: GoalStatus;
  startDate: Date;
  endDate: Date;
  responsible: IUser['_id'];
}

export enum GoalStatus {
  IN_PROGRESS = 'em andamento',
  COMPLETED = 'concluida',
  FAILED = 'falhada'
}

const GoalSchema = new mongoose.Schema({
  specification: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: Object.values(GoalStatus),
    default: GoalStatus.IN_PROGRESS
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  responsible: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

export default mongoose.model<IGoal>('Goal', GoalSchema);