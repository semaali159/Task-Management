import { err, ok, Result } from 'neverthrow';
import { DueTime } from "../value-object/DueTime.vo";
import { TaskPriority, TaskPriorityLevel } from "../value-object/priority.vo";
import { State, TaskState } from "../value-object/state.vo";
import { Title } from "../value-object/title.vo";
import { DomainError } from 'src/shared/domain/errors/domain-errors';
import { TaskError } from '../errors/domain-errors';

interface TaskCreate{
    id:string,
    title: string,
    description:string,
    dueAt: Date,
    priority: string,
    state: string,
    ownerId: string
}
export class Task{
private constructor(
    private readonly id:string,
    private title: Title,
    private description: string,
    private dueAt: DueTime,
    private priority: TaskPriority,
    private state: State,
    private readonly createdAt: Date,
    private updatedAt: Date,
    private readonly ownerId: string
){}

// Factory Methoed
static create(props:TaskCreate):Result<Task, DomainError>{

        const titleVO = Title.create(props.title);
        const dueAtVO = DueTime.create(props.dueAt);
        const priorityVO = TaskPriority.create(props.priority);
        const stateVO = State.create(props.state ?? "TO_DO");

   const combined = Result.combine([
    titleVO,
    dueAtVO,
    priorityVO,
    stateVO
])

if (combined.isErr()) {
    return err(combined.error)
}

const [title, dueAt, priority, state] = combined.value

return ok(new Task(
    props.id,
    title,
    props.description,
    dueAt,
    priority,
    state,
    new Date(),
    new Date(),
    props.ownerId
))
}

// Getters
public getId():string{return this.id}
public getTitle():Title           { return this.title}
public getDescription():string    {return this.description}
public getPriority():TaskPriority {return this.priority}
public getDueAt():DueTime         {return this.dueAt}
public getState():State           {return this.state}
public getCreatedAt(): Date       { return new Date(this.createdAt); } 
public getUpdatedAt(): Date       { return new Date(this.updatedAt); }

public changeState(newState:string |TaskState) :Result<void,DomainError>{
    const newStateResult = State.create(newState)
    if(newStateResult.isErr()) return err(newStateResult.error)
        const nextState = newStateResult.value
    if(!this.state.canTransitionTo(nextState)) return err(new TaskError(`Transition from ${this.state.value} to ${nextState.value} is not allowed.`))
this.state = nextState;
this.updatedAt = new Date()
return ok()  }

public changeTitle(newTitle: string ):Result<void,DomainError>{
    const newTitleResult = Title.create(newTitle)
    if(newTitleResult.isErr()) return err(newTitleResult.error )
        this.title = newTitleResult.value
    this.updatedAt = new Date()
    return ok()
}
public cancele ():Result<void,DomainError>{
   return this.changeState(TaskState.CANCELLED)

}

public changePriority(newPriority: string | TaskPriorityLevel):Result<void,DomainError>{
    const newpriorityResult = TaskPriority.create(newPriority)
    if(newpriorityResult.isErr()) return err(newpriorityResult.error)
      const   nextPriority = newpriorityResult.value
    if(this.priority.value === TaskPriorityLevel.HIGH && nextPriority.value === TaskPriorityLevel.LOW
        && this.state.value === TaskState.IN_PROGRESS
    )
    { err(new TaskError("Cannot downgrade URGENT tasks while they are IN_PROGRESS"))}
    this.priority = nextPriority
    this.updatedAt = new Date()
    return ok()
}
public isImportantThan(other: Task):boolean{
    if (this.priority.isEquel(other.priority)) {
        return this.dueAt.isBefore(other.dueAt);
    }
    return this.priority.isHigherThan(other.priority)
}

public postpone(days: number):Result<void,DomainError>{
    if(this.state.value === TaskState.COMPLETED){
        return err(new TaskError("Cannot postpone a completed task"))
    }
    const newDate = new Date(this.dueAt.value)
    newDate.setDate(newDate.getDate()+days)
    const newDueTimeResult = DueTime.create(newDate)
    if(newDueTimeResult.isErr()) return err(newDueTimeResult.error)
    this.dueAt = newDueTimeResult.value
    this.updatedAt = new Date()
    return ok()

}
 public needAttention():boolean{
        return this.dueAt.isUrgent() && this.state.value !== TaskState.COMPLETED
    }
}
