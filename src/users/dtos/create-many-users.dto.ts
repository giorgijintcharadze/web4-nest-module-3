import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, ValidateNested } from 'class-validator';

export class createManyUsersDto {
  @ApiProperty({
    type: 'array',
    required: true,
    items: {
      type: 'user',
    },
  })
  @IsNotEmpty()
  @IsArray()
  @ValidateNested()
  users!: createManyUsersDto[];
}
