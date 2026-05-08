import {Injectable, NotFoundException} from '@nestjs/common';
import {CreateUserDto, UserSkill} from "./dto/create-user.dto";
import {UpdateUserDto} from "./dto/update-user.dto";
import { v4 as uuid4 } from 'uuid';

@Injectable()
export class UserService {

    private users: { id: string; name: string; email: string; skills: UserSkill[]; isLive: boolean }[] = [
        {
            id: 'asd',
            name: "John",
            email: 'john@gmail.com',
            skills: [],
            isLive: false,
        },

        {
            id: 'qwe',
            name: "Liza",
            email: 'liza@gmail.com',
            skills: [],
            isLive: true,
        },
    ]

    findAll() {
        return this.users
    }

    findOne(id: string) {
        const user = this.users.find((user) => user.id === id);

        if(!user) {
            throw new NotFoundException('User not found');
        }

        return user
    }

    addUser(dto: CreateUserDto) {
        const existingUser = this.users.find(user => user.email === dto.email)

        if(existingUser) {
            throw new NotFoundException('User already exists');
        }

        const id = uuid4();

        const newUser = {
            id: id,
            name: dto.name,
            email: dto.email,
            skills: dto.skills,
            isLive: false,
        }

        this.users.unshift(newUser);

        return newUser;
    }

    update(id: string, dto: UpdateUserDto) {
        const user = this.findOne(id)

        if(!user) {
            throw new NotFoundException('User not found');
        }

        user.name = dto.name ?? user.name;
        user.email = dto.email ?? user.email;
        user.skills = dto.skills ?? user.skills as UserSkill[];

        return user
    }

    patch(id: string, dto: UpdateUserDto) {
        const user = this.findOne(id)

        if(!user) {
            throw new NotFoundException('User not found');
        }

        Object.assign(user, dto);

        return user
    }

    delete(id: string) {
        const user = this.findOne(id);

        if(!user) {
            throw new NotFoundException('User not found');
        }

        this.users = this.users.filter(u => u.id !== user.id);

        return {
            message: `User with id: "${user.id}" deleted`,
        }
    }
}
