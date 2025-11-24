import { Injectable, NotFoundException } from "@nestjs/common";
import type{ CreateTaskDto } from "./dto/create-task.dto.js";
import type { UpdateTaskDto } from "./dto/update-task.dto.js";


export interface Task {
    id: number;
    title: string;
    description: string;
}

@Injectable()
export class TasksService {
    private tasks: Task[] = [];
    getTasks() : Task[]{
        // Lógica para obtener todas las tareas de la base de datos
        return this.tasks;
    }
    getTaskById(id: number) : Task {
        // Lógica para obtener una tarea por su ID
        const task = this.tasks.find(task => task.id === id);
        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found.`);
        }
        return task;
    }

    createTask(task: CreateTaskDto): Task {
        // Lógica para crear una nueva tarea
        console.log(task);
        const createdTask: Task = {
            ...task,
            id: this.tasks.length + 1
        };
        this.tasks.push(createdTask);
        return createdTask;
    }
    updateTask(task: UpdateTaskDto) {
        console.log(task);
        // Lógica para actualizar una tarea existente
        return 'Atualizando Task';
    }
    updateTaskStatus() {
        // Lógica para actualizar el estado de una tarea
        return 'Atualizando status Task';
    }
    deleteTask() {
        // Lógica para borrar una tarea
        return 'Borrando tasks';
    }
    
}