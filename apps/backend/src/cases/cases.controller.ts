import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CasesService } from './cases.service';
import { CreateCaseDto } from './dto/create-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';

@Controller('cases')
@UseGuards(JwtAuthGuard)
export class CasesController {
  constructor(private casesService: CasesService) {}

  @Post()
  async create(@Body() createCaseDto: CreateCaseDto, @Request() req: any) {
    const case_ = await this.casesService.create(createCaseDto, req.user.id);
    return { success: true, data: case_ };
  }

  @Get()
  async findAll(@Query('skip') skip = 0, @Query('take') take = 10) {
    const cases = await this.casesService.findAll(+skip, +take);
    return { success: true, data: cases };
  }

  @Get('stats')
  async getStats() {
    const stats = await this.casesService.getCaseStats();
    return { success: true, data: stats };
  }

  @Get('by-status/:status')
  async findByStatus(
    @Param('status') status: string,
    @Query('skip') skip = 0,
    @Query('take') take = 10,
  ) {
    const cases = await this.casesService.findByStatus(status, +skip, +take);
    return { success: true, data: cases };
  }

  @Get('assigned-to/:userId')
  async findByAssignee(
    @Param('userId') userId: string,
    @Query('skip') skip = 0,
    @Query('take') take = 10,
  ) {
    const cases = await this.casesService.findByAssignee(userId, +skip, +take);
    return { success: true, data: cases };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const case_ = await this.casesService.findOne(id);
    return { success: true, data: case_ };
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCaseDto: UpdateCaseDto,
    @Request() req: any,
  ) {
    const case_ = await this.casesService.update(
      id,
      updateCaseDto,
      req.user.id,
    );
    return { success: true, data: case_ };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.casesService.remove(id);
    return { success: true, message: 'Case deleted successfully' };
  }
}
