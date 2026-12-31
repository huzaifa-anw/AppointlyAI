import { Body, Controller, Get, Post } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto.js';
import { UsersService } from './users.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('users')
export class UsersController {

    constructor (
        private readonly userService: UsersService
    ) {}

    @Post('signup')
    async signup (@Body() signupDto: SignupDto) {
        const result = await this.userService.signup(signupDto);
        return result;
    }

    @Post('login')
    async login (@Body() loginDto: LoginDto) {
        const found = await this.userService.login(loginDto);
        return found;
    }
}
