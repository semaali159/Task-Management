import { err, ok, Result } from "neverthrow"
import { DueDateInPastError,InvalidDueDateError } from "../errors/domain-errors"
import { DomainError } from "src/shared/domain/errors/domain-errors"

export class DueTime{
    private constructor(private readonly _value:Date){}
    public static create(raw: Date | string):Result<DueTime, DomainError>{
        const date = new Date(raw)
        if(isNaN(date.getTime())){
            return err(new InvalidDueDateError())
        }
        const now = new Date()
        if(date < now){
            return err(new DueDateInPastError())
        }
        return ok(new DueTime(date))
    }

    public get value():Date{
        return new Date(this._value)
    }

    public isBefore(other: DueTime): boolean {
    return this._value < other._value;
  }
  public isOverdue(): boolean {
    return this._value < new Date();
}
public isUrgent(): boolean {
    const twentyFourHoursInMs = 24 * 60 * 60 * 1000;
    const timeDiff = this._value.getTime() - new Date().getTime();
    return timeDiff > 0 && timeDiff < twentyFourHoursInMs;
}

}