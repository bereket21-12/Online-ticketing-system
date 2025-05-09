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

@Module({
  imports: [UserModule, AuthModule, RoleModule, PermissionModule, EventModule, TicketModule, VenueModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
