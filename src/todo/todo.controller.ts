import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTodoDto, UpdateTodoDto } from './dto';
import { TodoService } from './todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  getTodos() {
    return this.todoService.getTodoList();
  }

  @Post()
  createTodo(@Body() todo: CreateTodoDto) {
    return this.todoService.createTodo(todo);
  }

  @Patch(':id')
  updateTodo(
    @Body() todo: UpdateTodoDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.todoService.updateTodo(todo, id);
  }

  @Delete(':id')
  deleteTodo(@Param("id", ParseIntPipe) id : number){
    return this.todoService.deleteTodo(id)
  }
}
