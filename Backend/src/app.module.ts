import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { EventModule } from './event/event.module';
import { TicketModule } from './ticket/ticket.module';
import { VenueModule } from './venue/venue.module';
import { FileuploadModule } from './fileupload/fileupload.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { CategoryModule } from './category/category.module';
import { TickettypeModule } from './tickettype/tickettype.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    UserModule,
    AuthModule,
    RoleModule,
    PermissionModule,
    EventModule,
    TicketModule,
    VenueModule,
    FileuploadModule,
    CategoryModule,
    TickettypeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
