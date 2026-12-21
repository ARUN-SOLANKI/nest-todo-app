import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto, UpdateTodoDto } from './dto';
import { SORT, Todo } from './interface/todo.interface';
import { todoData } from './interface/todoData';

@Injectable()
export class TodoService {
  todoList: Todo[] = todoData;

  getTodoList(
    page: number,
    limit: number,
    search: string,
    isCompleted: boolean | undefined,
    sort: SORT = SORT.ASC,
  ) {
    const skip = (page - 1) * limit;
    const filteredData = this.todoList
      .filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
      .filter((i) => {
        if (isCompleted === undefined) return true;
        return i.isCompleted === isCompleted;
      });

    const sortedData = [...filteredData].sort((a, b) => {
      // const dateA = new Date(a.createdAt).getTime();
      // const dateB = new Date(b.createdAt).getTime();
      const dateA = b.id;
      const dateB = a.id;
    
      return sort === SORT.DESC ? dateB - dateA : dateA - dateB;
    });
    const data = sortedData.slice(skip, skip + limit);

    return {
      message: 'Data fetched successfully 🚀',
      data,
      total: filteredData.length,
      page,
      limit,
      totalPages: Math.ceil(filteredData.length / limit),
    };
  }

  getTodo(id: number) {
    const todo = this.todoList.find((i) => i.id === id);
    if (!todo) throw new NotFoundException('todo not found');
    return {
      message: 'todo Found',
      data: todo,
    };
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
    const index = this.todoList.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('Todo not found');
    this.todoList[index] = {
      ...this.todoList[index],
      ...data,
      updatedAt: new Date(),
    };
    return this.todoList[index];
  }

  deleteTodo(id: number) {
    const index = this.todoList.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('todo not found');
    const [deletedTodo] = this.todoList.splice(index, 1);

    return {
      message: 'Todo deleted successfully',
      data: deletedTodo,
    };
  }
}
