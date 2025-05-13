import { ApiProperty } from '@nestjs/swagger';
import {
  IsDecimal,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export enum TicketTypeEnum {
  VIP = 'VIP',
  GENERAL_ADMISSION = 'GENERAL_ADMISSION',
  OTHER = 'OTHER',
}

export class TicketTypeDto {
  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  eventId: number;

  @ApiProperty({ enum: TicketTypeEnum })
  @IsEnum(TicketTypeEnum)
  @IsNotEmpty()
  type: TicketTypeEnum;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsDecimal()
  @IsNotEmpty()
  price: number;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  createdAt: Date;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  updatedAt: Date;
}
