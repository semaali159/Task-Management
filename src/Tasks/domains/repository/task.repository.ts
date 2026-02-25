import { Task } from "../entities/tasks.entity";

export interface TaskRepository{
findById(id:string):Promise<Task>
findByUserId(id: string):Promise<Task>
save(task:Task):Promise<void>
delete(id: string): Promise<void>;
findOverdueTasks(): Promise<Task[]>;


}