import { Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Query, Req, Res, UseGuards } from "@nestjs/common";
import type { Request, Response } from "express";
import { AuthGuard } from "./guards/auth/auth.guard.js";
import { ValidateuserPipe } from "./pipes/validateuser/validateuser.pipe.js";


@Controller()
export class HelloController {

    @Get("/hello")
    index(@Req() request: Request, @Res() response : Response){
        console.log(request.url);
        response.status(200).json({"message": "Hello, World!"});
    }
    @Get("/new")
    @HttpCode(201)
    somethingNew(){
        return "This is something new.";
    }
    @Get("/notfound")
    @HttpCode(404)
    notFoundPage(){
        return "404 not found.";
    }
    @Get("/error")
    @HttpCode(500)
    errorPage(){
        return "error route";
    }
    @Get("/ticket/:num")
    getNumber(@Param('num', ParseIntPipe) num: number){
        console.log(typeof num);
        return `Your ticket number is ${num}`;
    }
    @Get("/active/:status")
        @UseGuards(AuthGuard)
    getStatus(@Param('status', ParseBoolPipe) status: boolean){
        console.log(typeof status);
        return `Your ticket number is ${status}`;
    }
    @Get("/greet")
    @UseGuards(AuthGuard)
    greet(@Query(ValidateuserPipe) query: { name: string, age: number }){
        console.log(typeof query.age);
        return `Hello, ${query.name} ${query.age + 120}`;
    }
}
    