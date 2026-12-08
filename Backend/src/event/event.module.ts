import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { PrismaService } from '../../prisma/prisma.service';
import { FileuploadService } from '../fileupload/fileupload.service';
import { CaslAbilityFactory } from '../casl/casl-ability.factory';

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
