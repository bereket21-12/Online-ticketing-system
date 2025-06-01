import { Injectable } from '@nestjs/common';
import { Event } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { FileuploadService } from 'src/fileupload/fileupload.service';

@Injectable()
export class EventService {
  constructor(
    private prisma: PrismaService,
    private fileupload: FileuploadService,
  ) {}

  async CreateEvent(
    event: CreateEventDto,
    file: Express.Multer.File,
  ): Promise<Event> {
    const image = await this.fileupload.uploadImage(file, 'Event');
    const newEvent = await this.prisma.event.create({
      data: {
        ...event,
        image: image,
        categoryId: Number(event.categoryId),
        venueId: Number(event.venueId),
        createdBy: Number(event.createdBy), // Make sure CreateEventDto includes createdBy
      },
    });
    return newEvent;
  }
  async findAll(): Promise<Event[]> {
    const events = await this.prisma.event.findMany({
      include: {
        category: true,
        venue: true,
        ticketTypes: true,
      },
    });
    return events;
  }
  async findOne(id: number): Promise<Event> {
    const event = await this.prisma.event.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        category: true,
        venue: true,
        ticketTypes: true,
      },
    });
    if (!event) {
      throw new Error(`Event with ID ${id} not found`);
    }
    return event;
  }
  async findAllByName(name: string): Promise<Event[]> {
    const events = await this.prisma.event.findMany({
      where: {
        title: {
          contains: name,
        },
      },
    });
    return events;
  }
  async update(
    id: number,
    event: CreateEventDto,
    file: Express.Multer.File,
  ): Promise<Event> {
    const image = await this.fileupload.uploadImage(file, 'Event');

    const updatedEvent = await this.prisma.event.update({
      where: {
        id: Number(id),
      },
      data: {
        ...event,
        ...(file && {
          image: image,
        }),
        categoryId: Number(event.categoryId),
        venueId: Number(event.venueId),
      },
    });
    return updatedEvent;
  }

  async remove(id: number): Promise<Event> {
    const deletedEvent = await this.prisma.event.delete({
      where: {
        id: Number(id),
      },
    });
    return deletedEvent;
  }
}
