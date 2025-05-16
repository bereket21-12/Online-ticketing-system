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
import { Public } from 'src/auth/public.decorator';

@Controller('tickettype')
export class TickettypeController {
  constructor(private readonly tickettypeService: TickettypeService) {}

  @Post()
  @Public()
  async create(@Body() createTicketTypeDto: CreateTicketTypeDto) {
    return this.tickettypeService.createTicketType(createTicketTypeDto);
  }

  @Get()
  @Public()
  async findAll() {
    return this.tickettypeService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    return this.tickettypeService.findOne(Number(id));
  }

  @Get('event/:eventId')
  @Public()
  async findAllByEventId(@Param('eventId') eventId: string) {
    return this.tickettypeService.findAllByEventId(Number(eventId));
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id') id: string,
    @Body() updateTicketTypeDto: CreateTicketTypeDto,
  ) {
    return this.tickettypeService.update(Number(id), updateTicketTypeDto);
  }

  @Delete(':id')
  @Public()
  async remove(@Param('id') id: string) {
    return this.tickettypeService.remove(Number(id));
  }
}
