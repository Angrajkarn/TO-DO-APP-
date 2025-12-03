"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const task_schema_1 = require("./schemas/task.schema");
let TasksService = class TasksService {
    taskModel;
    constructor(taskModel) {
        this.taskModel = taskModel;
    }
    async create(createTaskDto, userId) {
        const newTask = new this.taskModel({
            ...createTaskDto,
            user: userId,
        });
        return newTask.save();
    }
    async findAll(userId, query) {
        const filter = { user: userId };
        if (query.priority) {
            filter.priority = query.priority;
        }
        if (query.isCompleted) {
            filter.isCompleted = query.isCompleted === 'true';
        }
        let sort = { createdAt: -1 };
        if (query.sortBy === 'deadline') {
            sort = { deadline: 1 };
        }
        else if (query.sortBy === 'priority') {
        }
        return this.taskModel.find(filter).sort(sort).exec();
    }
    async findOne(id, userId) {
        const task = await this.taskModel.findOne({ _id: id, user: userId }).exec();
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }
    async update(id, updateTaskDto, userId) {
        const task = await this.taskModel.findOneAndUpdate({ _id: id, user: userId }, updateTaskDto, { new: true }).exec();
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }
    async remove(id, userId) {
        const result = await this.taskModel.deleteOne({ _id: id, user: userId }).exec();
        if (result.deletedCount === 0) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(task_schema_1.Task.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TasksService);
//# sourceMappingURL=tasks.service.js.map