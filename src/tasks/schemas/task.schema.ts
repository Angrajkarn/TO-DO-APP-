import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../../auth/schemas/user.schema';

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
    @Prop({ required: true })
    title: string;

    @Prop()
    description: string;

    @Prop()
    deadline: Date;

    @Prop({ enum: ['Low', 'Medium', 'High'], default: 'Medium' })
    priority: string;

    @Prop({ default: false })
    isCompleted: boolean;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    user: User;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
