import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): {
        message: string;
    };
    create(title: string): string;
    getProfile(userAgent: string, host: string): {
        id: number;
        name: string;
        email: string;
        userAgent: string;
        host: string;
    };
}
