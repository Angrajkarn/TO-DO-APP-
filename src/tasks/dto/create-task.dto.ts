import { IsNotEmpty, IsOptional, IsDateString, IsEnum } from 'class-validator';

export class CreateTaskDto {
    @IsNotEmpty()
    title: string;

    @IsOptional()
    description?: string;

    @IsOptional()
    @IsDateString()
    deadline?: string;

    @IsOptional()
    @IsEnum(['Low', 'Medium', 'High'])
    priority?: string;
}
