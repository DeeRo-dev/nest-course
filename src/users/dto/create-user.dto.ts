import { IsString, IsEmail, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;
    
    @IsOptional()
    @IsString()
    name?: string;
    
    @IsString()
    @MinLength(6)
    password: string;
}