import { Module } from '@nestjs/common';
import { VenueService } from './venue.service';
import { VenueController } from './venue.controller';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [VenueService, PrismaService],
  controllers: [VenueController],
})
export class VenueModule {}
