
import { DomainError } from "src/shared/domain/errors/domain-errors";

//Task Error

export class TaskNotFoundError extends DomainError {
  constructor(taskId?: string) {
    super(
      'TASK_NOT_FOUND',
      taskId ? `Task with ID ${taskId} not found` : 'Task not found',
      taskId ? { taskId } : undefined
    );
  }
}

export class TaskError extends DomainError {
  constructor(message: string) {
    super(
      'INVALID_iNPUT',message);
  }
}
// Title Error

export class TaskTitleEmptyError extends DomainError {
  constructor() {
    super('TASK_TITLE_EMPTY', 'Title cannot be empty');
  }
}

export class TaskTitleTooShortError extends DomainError {
  constructor(actual: number, min = 3) {
    super(
      'TASK_TITLE_TOO_SHORT',
      `Title must be at least ${min} characters (got ${actual})`,
      { actualLength: actual, minLength: min }
    );
  }
}

export class TaskTitleTooLongError extends DomainError {
  constructor(actual: number, max = 20) {
    super(
      'TASK_TITLE_TOO_LONG',
      `Title cannot exceed ${max} characters (got ${actual})`,
      { actualLength: actual, maxLength: max }
    );
  }
}

// Due Date Error
export class InvalidDueDateError extends DomainError {
  constructor(message = 'Invalid date format') {
    super('INVALID_DUE_DATE', message);
  }
}

export class DueDateInPastError extends DomainError {
  constructor() {
    super('DUE_DATE_IN_PAST', 'Due date must be in the future');
  }
}
// Priority Error
export class InvalidTaskPriorityError extends DomainError{
  constructor(message:string){
    super('INVALID_PRIORITY', message)

  }
}

// State Error 
export class InvalidTaskStateError extends DomainError{
  constructor(message: string){
    super('INVALID_STATE', message)
  }
}

// Auth Error
export class UnauthorizedError extends DomainError {
  constructor(message = 'Unauthorized') {
    super('UNAUTHORIZED', message);
  }
}