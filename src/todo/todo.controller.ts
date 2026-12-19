import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateTodoDto, UpdateTodoDto } from './dto';
import { TodoService } from './todo.service';
import { SORT } from './interface/todo.interface';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  getTodos(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('search', new DefaultValuePipe('')) search: string,
    @Query('isCompleted') isCompleted?: string,
    @Query('sort', new DefaultValuePipe("ASC")) sort?: SORT,
  ) {
    if (isCompleted !== undefined && !['true', 'false'].includes(isCompleted)) {
      throw new BadRequestException('isCompleted must be true or false');
    }

    const completed =
      isCompleted === undefined ? undefined : isCompleted === 'true';

    if (sort !== undefined && ![SORT.ASC, SORT.DESC].includes(sort)) {
      throw new BadRequestException('Sort must be ASC or DESC');
    }

    return this.todoService.getTodoList(page, limit, search, completed, sort);
  }

  @Get(':id')
  getTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.getTodo(id);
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
  deleteTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.deleteTodo(id);
  }
}
