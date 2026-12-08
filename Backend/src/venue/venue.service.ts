import { Injectable } from '@nestjs/common';
import { CreateVenueDto } from './dto/create-venue.dto';
import { Venue } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateVenueDto } from './dto/update-venue.dto';

@Injectable()
export class VenueService {
  constructor(private prisma: PrismaService) {}
  async create(venue: CreateVenueDto): Promise<Venue> {
    const { name, address, capacity } = venue;
    const newVenue = await this.prisma.venue.create({
      data: {
        name,
        address,
        capacity,
      },
    });
    return newVenue;
  }
  async findAllByName(name: string): Promise<Venue[]> {
    const venues = await this.prisma.venue.findMany({
      where: {
        name: {
          contains: name,
        },
      },
    });
    return venues;
  }
  async findAll(): Promise<Venue[]> {
    const venues = await this.prisma.venue.findMany();
    return venues;
  }

  async findOne(id: number): Promise<Venue> {
    const venue = await this.prisma.venue.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!venue) {
      throw new Error(`Venue with ID ${id} not found`);
    }
    return venue;
  }

  async findOneByName(name: string): Promise<Venue> {
    const venue = await this.prisma.venue.findUnique({
      where: {
        name,
      },
    });
    if (!venue) {
      throw new Error(`Venue with name ${name} not found`);
    }
    return venue;
  }

  async update(id: number, updateVenueDto: UpdateVenueDto): Promise<Venue> {
    const { name, address, capacity } = updateVenueDto;
    const updatedVenue = await this.prisma.venue.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
        address,
        capacity,
      },
    });
    return updatedVenue;
  }

  async remove(id: string): Promise<Venue> {
    const deletedVenue = await this.prisma.venue.delete({
      where: {
        id: Number(id),
      },
    });
    return deletedVenue;
  }

  async findByAddress(address: string): Promise<Venue[]> {
    const venues = await this.prisma.venue.findMany({
      where: {
        address: {
          contains: address,
        },
      },
    });
    return venues;
  }

  async findByCapacity(capacity: number): Promise<Venue[]> {
    const venues = await this.prisma.venue.findMany({
      where: {
        capacity: {
          gte: capacity,
        },
      },
    });
    return venues;
  }
}
