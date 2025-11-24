import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';


@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}
    
    getUsers() {
        // Lógica para obtener todos los usuarios de la base de datos
        return this.prisma.user.findMany();
    }

    createUser(newUser: CreateUserDto) {
        // Lógica para crear un nuevo usuario
        console.log(newUser);
        return this.prisma.user.create({ data: newUser });
    }
}