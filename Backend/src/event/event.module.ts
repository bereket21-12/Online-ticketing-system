import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { PrismaService } from '../../prisma/prisma.service';
import { FileuploadService } from 'src/fileupload/fileupload.service';
import { CaslAbilityFactory } from 'src/casl/casl-ability.factory';

@Module({
  providers: [
    EventService,
    PrismaService,
    FileuploadService,
    CaslAbilityFactory,
  ],
  controllers: [EventController],
})
export class EventModule {}
