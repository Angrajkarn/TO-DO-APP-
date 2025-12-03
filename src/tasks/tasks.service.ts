import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
    constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) { }

    async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
        const newTask = new this.taskModel({
            ...createTaskDto,
            user: userId,
        });
        return newTask.save();
    }

    async findAll(userId: string, query: any): Promise<Task[]> {
        const filter: any = { user: userId };

        if (query.priority) {
            filter.priority = query.priority;
        }
        if (query.isCompleted) {
            filter.isCompleted = query.isCompleted === 'true';
        }

        let sort: any = { createdAt: -1 }; // Default sort by newest
        if (query.sortBy === 'deadline') {
            sort = { deadline: 1 };
        } else if (query.sortBy === 'priority') {
            // Custom sort for priority is harder in Mongo directly without aggregation or numeric values
            // We'll stick to simple sorts for now, or handle in memory if needed, but let's just sort by title or date
        }

        return this.taskModel.find(filter).sort(sort).exec();
    }

    async findOne(id: string, userId: string): Promise<Task> {
        const task = await this.taskModel.findOne({ _id: id, user: userId }).exec();
        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }

    async update(id: string, updateTaskDto: UpdateTaskDto, userId: string): Promise<Task> {
        const task = await this.taskModel.findOneAndUpdate(
            { _id: id, user: userId },
            updateTaskDto,
            { new: true },
        ).exec();

        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }

    async remove(id: string, userId: string): Promise<void> {
        const result = await this.taskModel.deleteOne({ _id: id, user: userId }).exec();
        if (result.deletedCount === 0) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }
    }
}
