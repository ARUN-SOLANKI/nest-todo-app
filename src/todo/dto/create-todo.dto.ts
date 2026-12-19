import {
    IsBoolean,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
    MinLength
} from 'class-validator';

export class CreateTodoDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(30)
    title!: string;

    @IsString()
    @IsOptional()
    @MinLength(5)
    @MaxLength(100)
    description?: string;

    @IsBoolean()
    @IsOptional()
    isCompleted: boolean = false;
}
