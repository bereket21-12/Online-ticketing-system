import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { TicketService } from './ticket.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateticketDto } from './dto/update-ticket.dto';
import { ApiResponse } from '@nestjs/swagger';
import { TicketTypeDto } from './dto/ticketType.dto';

@Controller('ticket')
@ApiResponse({ type: TicketTypeDto })
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  async createTicket(@Body() createTicketDto: CreateTicketDto) {
    return this.ticketService.createTicket(createTicketDto);
  }

  @Get()
  async getAllTickets() {
    return this.ticketService.getAllTicket();
  }

  @Get('user/:userId/total')
  async getTotalAmountSpentByUser(@Param('userId') userId: number) {
    return this.ticketService.getTotalAmountSpentByUser(userId);
  }

  @Get('user/:userId/event/:eventId/total')
  getTotalAmountSpentByUserAttendingEvent(
    @Param('userId') userId: number,
    @Param('eventId') eventId: number,
  ) {
    return this.ticketService.getTotalSpentByUserOnEvent(userId, eventId);
  }

  @Get('user/:userId/event/:eventId')
  getTicketsByUserIdAndEventId(
    @Param('userId') userId: number,
    @Param('eventId') eventId: number,
  ) {
    return this.ticketService.getTotalSpentByUserOnEvent(userId, eventId);
  }

  @Get('user/:userId')
  async getTicketsByUserId(@Param('userId') userId: number) {
    return this.ticketService.getTicketByUserId(userId);
  }

  @Get('user/:userId/count')
  async getTicketCountUserAttendingEvent(@Param('userId') userId: number) {
    return this.ticketService.getTicketCountUserAttendingEvent(userId);
  }

  @Get(':id')
  async getTicketById(@Param('id') id: number) {
    return this.ticketService.getTicketById(id);
  }

  @Put(':id')
  async updateTicket(
    @Param('id') id: number,
    @Body() updateTicketDto: UpdateticketDto,
  ) {
    return this.ticketService.updateTicket(id, updateTicketDto);
  }

  @Delete(':id')
  async removeTicket(@Param('id') id: number) {
    return this.ticketService.remove(id);
  }
}
