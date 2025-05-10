import { ApiProperty } from '@nestjs/swagger';

export class TranslationDto {
  @ApiProperty({
    example: 'title',
    description: 'The field/attribute being translated',
  })
  field: string;

  @ApiProperty({
    example: 'en',
    description: 'Language code for the translation',
  })
  language: string;

  @ApiProperty({
    description: 'The translated value',
  })
  value: string;
}
