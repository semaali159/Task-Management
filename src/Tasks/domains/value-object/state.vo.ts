import { InvalidTaskStateError } from "../errors/domain-errors"
import { err, ok, Result } from 'neverthrow';
export enum TaskState{
    TO_DO = 'TO_DO',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED= 'CANCELLED'
}
export class State{
    private constructor(private readonly _value:TaskState){
    }
    public static create(raw:string | TaskState = TaskState.TO_DO):Result<State, InvalidTaskStateError>{
        const upper = typeof raw === 'string'? raw.toUpperCase() as TaskState:raw
    if(!Object.values(TaskState).includes(upper)){
        return err(new InvalidTaskStateError(`Invalid state: ${raw}`)) 
    }
return ok(new State(upper))
    }
    public get value(){
        return this._value;
    }
    public canTransitionTo(nextStatus:State):boolean{
        const current = this._value
        const next = nextStatus._value
        if (current === next) return true
        if(current === TaskState.COMPLETED || current === TaskState.CANCELLED){
            return false
        }
        if(current === TaskState.TO_DO && next=== TaskState.COMPLETED){
            return false
        }
        return true

    }
      public equals(other: State | null | undefined): boolean {
    if (other == null) return false;
    return this._value === other._value;
  }
   public toString(): string {
    return this._value;
  }
}