import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { AnnouncementsService } from './announcements.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import { Announcement } from './schemas/announcement.schema';

@ApiTags('announcements')
@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new announcement' })
  @ApiResponse({
    status: 201,
    description: 'Announcement created successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createAnnouncementDto: CreateAnnouncementDto,
  ): Promise<Announcement> {
    return this.announcementsService.create(createAnnouncementDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all announcements' })
  @ApiResponse({ status: 200, description: 'Return all announcements' })
  async findAll(): Promise<Announcement[]> {
    return this.announcementsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get announcement by ID' })
  @ApiResponse({ status: 200, description: 'Return announcement by ID' })
  @ApiResponse({ status: 404, description: 'Announcement not found' })
  @ApiParam({ name: 'id', description: 'Announcement ID' })
  async findOne(@Param('id') id: string): Promise<Announcement> {
    return this.announcementsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update announcement by ID' })
  @ApiResponse({
    status: 200,
    description: 'Announcement updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Announcement not found' })
  @ApiParam({ name: 'id', description: 'Announcement ID' })
  async update(
    @Param('id') id: string,
    @Body() updateAnnouncementDto: UpdateAnnouncementDto,
  ): Promise<Announcement> {
    return this.announcementsService.update(id, updateAnnouncementDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete announcement by ID' })
  @ApiResponse({
    status: 204,
    description: 'Announcement deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Announcement not found' })
  @ApiParam({ name: 'id', description: 'Announcement ID' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.announcementsService.remove(id);
  }

  @Patch(':id/soft-delete')
  @ApiOperation({ summary: 'Soft delete announcement by ID' })
  @ApiResponse({
    status: 200,
    description: 'Announcement soft deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Announcement not found' })
  @ApiParam({ name: 'id', description: 'Announcement ID' })
  async softDelete(@Param('id') id: string): Promise<Announcement> {
    return this.announcementsService.softDelete(id);
  }
}
