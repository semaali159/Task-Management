import { err, ok, Result } from "neverthrow";
import { InvalidTaskPriorityError } from "../errors/domain-errors";
import { DomainError } from "src/shared/domain/errors/domain-errors";

export enum TaskPriorityLevel {
  URGENT   = 'URGENT', 
  HIGH     = 'HIGH',     
  MEDIUM   = 'MEDIUM',
  LOW      = 'LOW',      
}
export class TaskPriority{
    private constructor(private readonly _value:TaskPriorityLevel){}
    public static create(raw:string | TaskPriorityLevel = TaskPriorityLevel.MEDIUM):Result<TaskPriority,DomainError>{
        const upper = typeof raw === 'string' ? raw.toUpperCase() as TaskPriorityLevel : raw;
        if (!Object.values(TaskPriorityLevel).includes(upper)) {
      return err(new InvalidTaskPriorityError(`Invalid priority: ${raw}`)) ;
    }

    return ok(new TaskPriority(upper));
    }
    public get value(){
        return this._value
    }
    public isHigherThan(other: TaskPriority):boolean{
        const order = [TaskPriorityLevel.LOW, TaskPriorityLevel.MEDIUM, TaskPriorityLevel.HIGH, TaskPriorityLevel.URGENT]
        return order.indexOf(this._value) > order.indexOf(other._value);
    }
    public toString(): string {
    return this.value;
  }
  public isEquel(other: TaskPriority):boolean{
    return this._value === other._value
  }
}
