import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';
import { AuthMiddleware } from './auth/auth.middleware.js';


@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware).forRoutes(
        {path: 'users', method: RequestMethod.GET},
        {path: 'users', method: RequestMethod.POST}
      ).apply(AuthMiddleware).forRoutes('users');
  }
}
