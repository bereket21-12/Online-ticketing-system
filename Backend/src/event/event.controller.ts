import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { ApiResponse } from '@nestjs/swagger';
import { EventDto } from './dto/event.dto';
import { Public } from 'src/auth/public.decorator';
import { FileInterceptor } from '@nestjs/platform-express';
import { User } from 'src/common';

@Controller('event')
@ApiResponse({ type: EventDto })
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  // @Public()
  async create(
    @Body() createEventDto: CreateEventDto,
    @UploadedFile() file: Express.Multer.File,
    @User('userId') userId: number,
  ) {
    return this.eventService.CreateEvent(createEventDto, file, userId);
  }

  @Get()
  @Public()
  async findAll() {
    return this.eventService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: number) {
    return this.eventService.findOne(id);
  }

  @Get('search/:name')
  @Public()
  async findAllByName(@Param('name') name: string) {
    return this.eventService.findAllByName(name);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('image'))
  @Public()
  async update(
    @Param('id') id: number,
    @Body() updateEventDto: CreateEventDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.eventService.update(id, updateEventDto, file);
  }

  @Delete(':id')
  @Public()
  async remove(@Param('id') id: number) {
    return this.eventService.remove(id);
  }
}
