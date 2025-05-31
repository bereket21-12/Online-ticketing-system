import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { Ticket } from '@prisma/client';
import { UpdateticketDto } from './dto/update-ticket.dto';

@Injectable()
export class TicketService {
  constructor(private prisma: PrismaService) {}

  async createTicket(data: CreateTicketDto): Promise<Ticket> {
    const ticket = await this.prisma.ticket.create({
      data: {
        eventId: Number(data.eventId),
        userId: Number(data.userId),
        ticketTypeId: Number(data.ticketType),
      },
    });
    return ticket;
  }

  async getTicketByUserId(userId: number): Promise<Ticket[]> {
    const tickets = await this.prisma.ticket.findMany({
      where: {
        userId: Number(userId),
      },
      include: {
        event: true,
        ticketType: true,
      },
    });
    if (!tickets || tickets.length === 0) {
      throw new Error(`No tickets found for user with ID ${userId}`);
    }
    return tickets;
  }

  //get the amount of money spent by user on tickets
  async getTotalAmountSpentByUser(userId: number): Promise<number> {
    const tickets = await this.prisma.ticket.findMany({
      where: {
        userId: Number(userId),
      },
      include: {
        ticketType: true,
      },
    });

    if (!tickets || tickets.length === 0) {
      throw new Error(
        `No tickets found for user with ID ${userId} attending event `,
      );
    }

    // Assuming ticketType has a 'price' field
    const totalAmount = tickets.reduce((sum, ticket) => {
      const price = ticket.ticketType?.price
        ? Number(ticket.ticketType.price)
        : 0;
      return sum + price;
    }, 0);

    return totalAmount;
  }

  async getTicketCountUserAttendingEvent(userId: number): Promise<number> {
    const count = await this.prisma.ticket.count({
      where: {
        userId: Number(userId),
      },
    });

    if (count === 0) {
      throw new Error(
        `No tickets found for user with ID ${userId} attending event `,
      );
    }

    return count;
  }

  async getAllTicket(): Promise<Ticket[]> {
    const ticket = this.prisma.ticket.findMany();
    return ticket;
  }

  async getTicketById(id: number): Promise<Ticket> {
    const ticket = await this.prisma.ticket.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!ticket) {
      throw new Error(`Ticket with ID ${id} not found`);
    }

    return ticket;
  }

  async updateTicket(id: number, data: UpdateticketDto): Promise<Ticket> {
    // Remove undefined fields from data
    const filteredData = Object.fromEntries(
      Object.entries(data).filter(([, v]) => v !== undefined),
    );

    const newTicket = await this.prisma.ticket.update({
      where: {
        id: Number(id),
      },
      data: filteredData,
    });

    return newTicket;
  }

  async remove(id: number): Promise<Ticket> {
    const deletedTicket = await this.prisma.ticket.delete({
      where: {
        id: Number(id),
      },
    });

    if (!deletedTicket) {
      throw new Error(`Ticket with ID ${id} is not found`);
    }

    return deletedTicket;
  }
}
