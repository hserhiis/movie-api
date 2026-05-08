import { Injectable } from '@nestjs/common';
import {CreateActorDto} from "./dto/create-actor.dto";
import {InjectRepository} from "@nestjs/typeorm";
import {ActorEntity} from "./entities/actors.entity";
import {Repository} from "typeorm";

@Injectable()
export class ActorService {
    constructor(
        @InjectRepository(ActorEntity)
        private readonly actorRepository: Repository<ActorEntity>,
    ) {}

    async create(dto: CreateActorDto): Promise<CreateActorDto> {
        const { name } = dto;

        const actor = this.actorRepository.create({
            name,
        })

        return await this.actorRepository.save(actor);
    }
}
