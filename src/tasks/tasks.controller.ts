import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Put,
    Query,

} from "@nestjs/common";
import { TasksService } from "./tasks.service.js";
import { CreateTaskDto } from "./dto/create-task.dto.js";
import { UpdateTaskDto } from "./dto/update-task.dto.js";


@Controller("/tasks")
export class TasksController {
    tasksService: TasksService;

    constructor(tasksService: TasksService) {
        this.tasksService = tasksService;
    }

    @Get()
    getAllEstasks(@Query() query: any) {
        console.log(query);
        return this.tasksService.getTasks();
    }
    @Get("/:id")
    gettaskById(@Param("id") id: string) {
        console.log(id);
        return this.tasksService.getTaskById(parseInt(id, 10));
    }

    @Post()
    createTask(@Body() task: CreateTaskDto) {
        return this.tasksService.createTask(task);
    }

    @Put()
    updatedTask(@Body() task: UpdateTaskDto) {
        return this.tasksService.updateTask(task);
    }

    @Patch()
    updatedTaskStatus() {
        return this.tasksService.updateTaskStatus();
    }

    @Delete()
    deleteTasks() {
        return this.tasksService.deleteTask();
    }
}
