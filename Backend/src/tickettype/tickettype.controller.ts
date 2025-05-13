import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { TickettypeService } from './tickettype.service';
import { CreateTicketTypeDto } from './dto/create_tickettype.dto';

@Controller('tickettype')
export class TickettypeController {
  constructor(private readonly tickettypeService: TickettypeService) {}

  @Post()
  async create(@Body() createTicketTypeDto: CreateTicketTypeDto) {
    return this.tickettypeService.createTicketType(createTicketTypeDto);
  }

  @Get()
  async findAll() {
    return this.tickettypeService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tickettypeService.findOne(Number(id));
  }

  @Get('event/:eventId')
  async findAllByEventId(@Param('eventId') eventId: string) {
    return this.tickettypeService.findAllByEventId(Number(eventId));
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTicketTypeDto: CreateTicketTypeDto,
  ) {
    return this.tickettypeService.update(Number(id), updateTicketTypeDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.tickettypeService.remove(Number(id));
  }
}
