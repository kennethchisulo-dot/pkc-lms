import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { AppService } from './app.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('System')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Application is healthy',
    schema: {
      example: {
        status: 'ok',
        timestamp: '2026-12-21T10:00:00Z',
        uptime: 123456,
        environment: 'development',
      },
    },
  })
  async health(@Res() res: Response) {
    const health = await this.appService.getHealth();
    return res.status(200).json(health);
  }

  @Get()
  @ApiOperation({ summary: 'API root endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Welcome message',
    schema: {
      example: {
        message: 'Welcome to PKC Legal Management System API',
        version: '1.0.0',
        docs: '/api/docs',
      },
    },
  })
  root() {
    return this.appService.getWelcome();
  }
}
