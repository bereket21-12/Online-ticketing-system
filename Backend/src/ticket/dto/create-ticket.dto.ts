import { IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum TicketType {
  VIP = 'VIP',
  GENERAL_ADMISSION = 'GENERAL_ADMISSION',
  OTHER = 'OTHER',
}

export class CreateTicketDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  eventId: number;

  @ApiProperty({ enum: TicketType })
  @IsNotEmpty()
  @IsEnum(TicketType)
  ticketType: TicketType;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  price: number;
}
