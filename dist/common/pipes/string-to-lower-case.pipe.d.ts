import { type ArgumentMetadata, PipeTransform } from "@nestjs/common";
export declare class StringToLowerCasePipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata): string;
}
