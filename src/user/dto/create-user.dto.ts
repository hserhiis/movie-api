import {
    IsArray,
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUrl, IsUUID,
    Length,
    Matches,
    MinLength
} from "class-validator";
import {UserService} from "../user.service";
import {StartsWith} from "../decorators/starts-with.decorator";

export enum UserSkill {
    REACT = 'React',
    NODE = 'Node js',
    NEXT = 'Next js',
}

export class CreateUserDto {
    @IsString({ message: 'User name must be a string' })
    @IsNotEmpty({ message: 'User name can not be empty' })
    @StartsWith('Admin: ')
    @Length(3, 40, {message: 'User name length must be at least 3 characters and less or equal than 40' })
    name: string;

    @IsString({ message: 'User email must be a string' })
    @IsNotEmpty({ message: 'User email can not be empty' })
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6, { message: 'Password must be at least 6 characters' })
    @Matches(/[a-zA-Z]/, { message: 'Password must contain at least one letter' })
    @Matches(/\d/, { message: 'Password must contain at least one number' })
    password: string;

    @IsOptional()
    @IsUrl({
        protocols: ['https'],
        require_protocol: true,
        require_valid_protocol: true,
        host_whitelist: ['linkedin.com'],
    },
        {message: 'User url must be a valid URL' }
    )
    linkedinUrl: string;

    @IsOptional()
    @IsArray({message: 'User skills must be an array' })
    @IsEnum(UserSkill, {each: true, message: 'Each user skill is not exist' })
    skills: UserSkill[];
}