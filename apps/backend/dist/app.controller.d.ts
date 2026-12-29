import { Response } from 'express';
import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    health(res: Response): Promise<Response<any, Record<string, any>>>;
    root(): object;
}
