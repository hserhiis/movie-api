export declare enum UserSkill {
    REACT = "React",
    NODE = "Node js",
    NEXT = "Next js"
}
export declare class CreateUserDto {
    name: string;
    email: string;
    password: string;
    linkedinUrl: string;
    skills: UserSkill[];
}
