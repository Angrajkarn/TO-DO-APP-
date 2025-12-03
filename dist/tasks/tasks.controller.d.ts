import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto, req: any): Promise<import("./schemas/task.schema").Task>;
    findAll(req: any, query: any): Promise<import("./schemas/task.schema").Task[]>;
    findOne(id: string, req: any): Promise<import("./schemas/task.schema").Task>;
    update(id: string, updateTaskDto: UpdateTaskDto, req: any): Promise<import("./schemas/task.schema").Task>;
    remove(id: string, req: any): Promise<void>;
}
