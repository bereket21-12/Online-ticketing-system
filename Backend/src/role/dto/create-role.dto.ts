import { ApiProperty } from '@nestjs/swagger';
import { TranslationDto } from './translation.dto';

export class CreateRoleDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  Active: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date;

  @ApiProperty()
  permissionIds: number[];

  @ApiProperty({ type: () => [TranslationDto] })
  translations: TranslationDto[];
}
