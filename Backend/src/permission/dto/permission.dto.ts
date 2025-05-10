import { ApiProperty } from '@nestjs/swagger';

export class PermissionDto {
  @ApiProperty()
  action: string;

  @ApiProperty()
  subject: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date;
}
