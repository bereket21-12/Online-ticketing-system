import { Injectable } from '@nestjs/common';
import { TicketType } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTicketTypeDto } from './dto/create_tickettype.dto';

@Injectable()
export class TickettypeService {
  constructor(private prisma: PrismaService) {}

  async createTicketType(ticketType: CreateTicketTypeDto): Promise<TicketType> {
    const { eventId, ...rest } = ticketType;
    const newTicketType = await this.prisma.ticketType.create({
      data: {
        ...rest,
        event: {
          connect: { id: Number(eventId) },
        },
      },
    });
    return newTicketType;
  }

  async findAll(): Promise<TicketType[]> {
    const ticketTypes = await this.prisma.ticketType.findMany();
    return ticketTypes;
  }
  async findOne(id: number): Promise<TicketType> {
    const ticketType = await this.prisma.ticketType.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!ticketType) {
      throw new Error(`Ticket Type with ID ${id} not found`);
    }
    return ticketType;
  }
  async findAllByEventId(eventId: number): Promise<TicketType[]> {
    const ticketTypes = await this.prisma.ticketType.findMany({
      where: {
        eventId: Number(eventId),
      },
    });
    return ticketTypes;
  }
  async update(
    id: number,
    ticketType: CreateTicketTypeDto,
  ): Promise<TicketType> {
    const updatedTicketType = await this.prisma.ticketType.update({
      where: {
        id: Number(id),
      },
      data: {
        ...ticketType,
        eventId: Number(ticketType.eventId),
      },
    });
    return updatedTicketType;
  }
  async remove(id: number): Promise<TicketType> {
    const deletedTicketType = await this.prisma.ticketType.delete({
      where: {
        id: Number(id),
      },
    });
    return deletedTicketType;
  }
}
