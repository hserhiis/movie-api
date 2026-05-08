import { CreateActorDto } from "./dto/create-actor.dto";
import { ActorEntity } from "./entities/actors.entity";
import { Repository } from "typeorm";
export declare class ActorService {
    private readonly actorRepository;
    constructor(actorRepository: Repository<ActorEntity>);
    create(dto: CreateActorDto): Promise<CreateActorDto>;
}
