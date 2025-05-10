import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { PrismaService } from 'prisma/prisma.service';
import { FileuploadService } from 'src/fileupload/fileupload.service';

@Module({
  providers: [EventService, PrismaService, FileuploadService],
  controllers: [EventController],
})
export class EventModule {}
