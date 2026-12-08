import { Module } from '@nestjs/common';
import { TickettypeService } from './tickettype.service';
import { TickettypeController } from './tickettype.controller';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [TickettypeService, PrismaService],
  controllers: [TickettypeController],
})
export class TickettypeModule {}
