import { ConfigService } from "@nestjs/config";
import type { TypeOrmModuleOptions } from "@nestjs/typeorm";
export declare function getTypeOrmConfig(configService: ConfigService): Promise<TypeOrmModuleOptions>;
