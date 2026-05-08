import { ActorService } from './actor.service';
import { CreateActorDto } from "./dto/create-actor.dto";
export declare class ActorController {
    private readonly actorService;
    constructor(actorService: ActorService);
    create(dto: CreateActorDto): Promise<CreateActorDto>;
}
