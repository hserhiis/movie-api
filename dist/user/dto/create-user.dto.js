"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserDto = exports.UserSkill = void 0;
const class_validator_1 = require("class-validator");
const starts_with_decorator_1 = require("../decorators/starts-with.decorator");
var UserSkill;
(function (UserSkill) {
    UserSkill["REACT"] = "React";
    UserSkill["NODE"] = "Node js";
    UserSkill["NEXT"] = "Next js";
})(UserSkill || (exports.UserSkill = UserSkill = {}));
class CreateUserDto {
    name;
    email;
    password;
    linkedinUrl;
    skills;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'User name must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'User name can not be empty' }),
    (0, starts_with_decorator_1.StartsWith)('Admin: '),
    (0, class_validator_1.Length)(3, 40, { message: 'User name length must be at least 3 characters and less or equal than 40' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'User email must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'User email can not be empty' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6, { message: 'Password must be at least 6 characters' }),
    (0, class_validator_1.Matches)(/[a-zA-Z]/, { message: 'Password must contain at least one letter' }),
    (0, class_validator_1.Matches)(/\d/, { message: 'Password must contain at least one number' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({
        protocols: ['https'],
        require_protocol: true,
        require_valid_protocol: true,
        host_whitelist: ['linkedin.com'],
    }, { message: 'User url must be a valid URL' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "linkedinUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'User skills must be an array' }),
    (0, class_validator_1.IsEnum)(UserSkill, { each: true, message: 'Each user skill is not exist' }),
    __metadata("design:type", Array)
], CreateUserDto.prototype, "skills", void 0);
//# sourceMappingURL=create-user.dto.js.map