import { ApiProperty } from '@nestjs/swagger';

export class TokenResponseDto {
  @ApiProperty({
    description: 'The access token used for authentication',
  })
  access_token: string;

  @ApiProperty({
    description: 'The ID token containing user-specific claims',
  })
  id_token: string;

  @ApiProperty({
    description: 'The refresh token used to obtain new access tokens',
  })
  refresh_token: string;
}
