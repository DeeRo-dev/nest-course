export interface UpdateTaskDto {
    title?: string;
    description?: string;
}import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateTaskDto {
    @IsOptional()
    @IsString()
    @MinLength(4)
    title?: string;
    
    @IsOptional()
    @IsString()
    @MinLength(4)
    description?: string;
}