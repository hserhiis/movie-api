"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let UserService = class UserService {
    users = [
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
    ];
    findAll() {
        return this.users;
    }
    findOne(id) {
        const user = this.users.find((user) => user.id === id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    addUser(dto) {
        const existingUser = this.users.find(user => user.email === dto.email);
        if (existingUser) {
            throw new common_1.NotFoundException('User already exists');
        }
        const id = (0, uuid_1.v4)();
        const newUser = {
            id: id,
            name: dto.name,
            email: dto.email,
            skills: dto.skills,
            isLive: false,
        };
        this.users.unshift(newUser);
        return newUser;
    }
    update(id, dto) {
        const user = this.findOne(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        user.name = dto.name ?? user.name;
        user.email = dto.email ?? user.email;
        user.skills = dto.skills ?? user.skills;
        return user;
    }
    patch(id, dto) {
        const user = this.findOne(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        Object.assign(user, dto);
        return user;
    }
    delete(id) {
        const user = this.findOne(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        this.users = this.users.filter(u => u.id !== user.id);
        return {
            message: `User with id: "${user.id}" deleted`,
        };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)()
], UserService);
//# sourceMappingURL=user.service.js.map