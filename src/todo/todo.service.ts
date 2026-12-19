import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './interface/todo.interface';
import { CreateTodoDto, UpdateTodoDto } from './dto';
import { throwError } from 'rxjs';
import { todoData } from './interface/todoData';

@Injectable()
export class TodoService {
  todoList: Todo[] = todoData

  getTodoList() {
    return this.todoList;
  }

  createTodo(data: CreateTodoDto) {
    const todo = {
      ...data,
      id: this.todoList.length + 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.todoList.push(todo);
    return todo;
  }

  updateTodo(data: UpdateTodoDto, id: number) {
    const index = this.todoList.findIndex((i) => i.id == id);
    if (index === -1)  throw new NotFoundException('Todo not found');
    this.todoList[index] = {
      ...this.todoList[index],
      ...data,
      updatedAt: new Date(),
    };
    return this.todoList[index];
  }


  deleteTodo(id:number){
    const index = this.todoList.findIndex(i => i.id === id);
    if(index === -1) throw new NotFoundException("todo not found");
    const deletedItem = this.todoList.splice(index ,1);
    return deletedItem

  }
}
