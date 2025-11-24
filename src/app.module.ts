import { Module } from '@nestjs/common';
import { ProjectsModule } from './projects/projects.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { HelloController } from './hello/hello.controller.js';
import { PrismaModule } from './prisma/prisma.module.js';



@Module({
  imports: [TasksModule, ProjectsModule, AuthModule, UsersModule, PaymentsModule, PrismaModule],
  controllers: [HelloController],
  providers: [],
})
export class AppModule {}
