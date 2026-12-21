import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private startTime = Date.now();

  getWelcome(): object {
    return {
      message: 'Welcome to PKC Legal Management System API',
      version: '1.0.0',
      docs: '/api/v1/docs',
      status: 'running',
    };
  }

  async getHealth(): Promise<object> {
    const uptime = Math.floor((Date.now() - this.startTime) / 1000);

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime,
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
    };
  }
}
