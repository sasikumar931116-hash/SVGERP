import { Controller, Get, Post, Patch, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto, TaskStatus } from '@electcare/shared-types';

@ApiTags('Universal Dashboard To-Do Tasks')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all to-do tasks for dashboard (filterable by assigned user)' })
  async getTasks(@Query('userId') userId?: string) {
    const tasks = await this.tasksService.getTasksForUser(userId);
    return {
      success: true,
      data: tasks,
      count: tasks.length,
      timestamp: new Date().toISOString(),
    };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new to-do task (or auto-triggered from ERP workflow)' })
  async createTask(@Body() dto: CreateTaskDto) {
    const task = await this.tasksService.createTask(dto);
    return {
      success: true,
      message: 'Task created successfully and pushed to user dashboard in real time',
      data: task,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update to-do task status (e.g. COMPLETED, IN_PROGRESS)' })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: TaskStatus,
  ) {
    const updated = await this.tasksService.updateTaskStatus(id, status);
    return {
      success: true,
      message: 'Task status updated',
      data: updated,
      timestamp: new Date().toISOString(),
    };
  }
}
