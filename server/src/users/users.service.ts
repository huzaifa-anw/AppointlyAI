import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class UsersService {

    constructor (private readonly prisma: PrismaService) {}

    async signup (dto: SignupDto) {
        const existing = await this.prisma.user.findFirst({
            where: {
                email: dto.email
            }
        })

        if (existing) {
            throw new ConflictException("User already exists");
        }

        const SALT_ROUNDS = 11;
        const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

        const created = await this.prisma.user.create({
            data: {
                email: dto.email,
                passwordHash,
            }
        })

        const sanitized = {
            email: created.email
        }

        return sanitized;
    }

    async login (dto: LoginDto) {
        const found = await this.prisma.user.findFirst({
            where: {
                email: dto.email
            }
        });

        if (!found) {
            throw new BadRequestException('Invalid email or password');
        }

        const match = await bcrypt.compare(dto.password, found.passwordHash);

        if (!match) {
            throw new BadRequestException('Invalid email or password');
        }
    }
}
