import * as userService_1 from './user.service';
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UserController {
    private readonly userService;
    constructor(userService: userService_1.UserService);
    findAll(): {
        id: string;
        name: string;
        email: string;
        skills: import("./dto/create-user.dto").UserSkill[];
        isLive: boolean;
    }[];
    findOne(id: string): {
        id: string;
        name: string;
        email: string;
        skills: import("./dto/create-user.dto").UserSkill[];
        isLive: boolean;
    };
    add(dto: CreateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: import("./dto/create-user.dto").UserSkill[];
        isLive: boolean;
    };
    update(id: string, dto: UpdateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: import("./dto/create-user.dto").UserSkill[];
        isLive: boolean;
    };
    patch(id: string, dto: UpdateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: import("./dto/create-user.dto").UserSkill[];
        isLive: boolean;
    };
    delete(id: string): {
        message: string;
    };
}
