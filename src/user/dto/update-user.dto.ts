import {IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, Length} from "class-validator";
import {Transform} from "class-transformer";
import {CreateUserDto} from "./create-user.dto";
import {PartialType} from "@nestjs/mapped-types";

export class UpdateUserDto extends PartialType(CreateUserDto){
    @IsOptional()
    @Transform(({value}) => {
        if (value === 'true' || value === true) return true;
        if (value === 'false' || value === false) return false;
        return value;
    })
    @IsBoolean({message: 'User isLive must be a boolean' })
    isLive?: boolean;
}