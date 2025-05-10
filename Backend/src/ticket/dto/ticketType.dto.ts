import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export enum TicketType {
  VIP = 'VIP',
  GENERAL_ADMISSION = 'GENERAL_ADMISSION',
  OTHER = 'OTHER',
}

export class TicketTypeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: TicketType })
  @IsNotEmpty()
  @IsEnum(TicketType)
  ticketType: TicketType;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  createdAt: Date;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  updatedAt: Date;
}
