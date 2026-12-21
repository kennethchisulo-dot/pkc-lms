import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionGuard } from '../common/guards/permission.guard';
import { RequirePermission } from '../common/decorators/require-permission.decorator';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('bearer')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @RequirePermission('users.list')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'List all users' })
  async findAll(
    @Query('skip') skip = 0,
    @Query('take') take = 10,
  ) {
    const result = await this.usersService.findAll(skip, take);
    return {
      statusCode: 200,
      message: 'Success',
      data: result,
    };
  }

  @Get(':id')
  @RequirePermission('users.read')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Get user by ID' })
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);
    return {
      statusCode: 200,
      message: 'Success',
      data: user,
    };
  }

  @Post()
  @RequirePermission('users.create')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Create new user' })
  async create(@Body() createUserDto: any) {
    const user = await this.usersService.create(createUserDto);
    return {
      statusCode: 201,
      message: 'User created successfully',
      data: user,
    };
  }

  @Put(':id')
  @RequirePermission('users.update')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Update user' })
  async update(@Param('id') id: string, @Body() updateUserDto: any) {
    const user = await this.usersService.update(id, updateUserDto);
    return {
      statusCode: 200,
      message: 'User updated successfully',
      data: user,
    };
  }

  @Delete(':id')
  @RequirePermission('users.delete')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Delete user' })
  async delete(@Param('id') id: string) {
    await this.usersService.delete(id);
    return {
      statusCode: 200,
      message: 'User deleted successfully',
      data: null,
    };
  }

  @Post(':userId/roles/:roleId')
  @RequirePermission('users.update')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Assign role to user' })
  async assignRole(
    @Param('userId') userId: string,
    @Param('roleId') roleId: string,
  ) {
    await this.usersService.assignRole(userId, roleId);
    return {
      statusCode: 200,
      message: 'Role assigned successfully',
      data: null,
    };
  }

  @Delete(':userId/roles/:roleId')
  @RequirePermission('users.update')
  @UseGuards(PermissionGuard)
  @ApiOperation({ summary: 'Remove role from user' })
  async removeRole(
    @Param('userId') userId: string,
    @Param('roleId') roleId: string,
  ) {
    await this.usersService.removeRole(userId, roleId);
    return {
      statusCode: 200,
      message: 'Role removed successfully',
      data: null,
    };
  }
}
