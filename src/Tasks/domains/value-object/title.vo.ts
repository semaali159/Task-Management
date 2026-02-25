import { err, ok, Result } from "neverthrow";
import {TaskTitleTooLongError, TaskTitleTooShortError, TaskTitleEmptyError } from "../errors/domain-errors"
import { DomainError } from "src/shared/domain/errors/domain-errors";

export class Title{
    private constructor(private readonly _value:string){    }
  
    public static create(title: string): Result<Title,DomainError>{
        const value = (title ?? '').trim();
        if(value.length === 0){
            return err(new TaskTitleEmptyError()) 
        }

        if(value.length < 3){
            return err(new TaskTitleTooShortError(value.length)) 
        }
        if(value.length > 20){
            return err(new TaskTitleTooLongError(value.length)) 
        }

            return ok(new Title(value))
    }

    public get value(): string{
        return this._value
    }
    public equels(title:Title):boolean{
        return this._value === title._value
    }


}