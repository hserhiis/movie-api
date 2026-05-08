import { CreateUserDto, UserSkill } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UserService {
    private users;
    findAll(): {
        id: string;
        name: string;
        email: string;
        skills: UserSkill[];
        isLive: boolean;
    }[];
    findOne(id: string): {
        id: string;
        name: string;
        email: string;
        skills: UserSkill[];
        isLive: boolean;
    };
    addUser(dto: CreateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: UserSkill[];
        isLive: boolean;
    };
    update(id: string, dto: UpdateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: UserSkill[];
        isLive: boolean;
    };
    patch(id: string, dto: UpdateUserDto): {
        id: string;
        name: string;
        email: string;
        skills: UserSkill[];
        isLive: boolean;
    };
    delete(id: string): {
        message: string;
    };
}
