import { ApiProperty } from '@nestjs/swagger';

export class RoleDto {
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
}
