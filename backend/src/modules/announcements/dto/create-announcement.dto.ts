import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAnnouncementDto {
  @ApiProperty({ description: 'Title of the announcement' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Author of the announcement' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ description: 'Subject/course related to announcement' })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({ description: 'Message content' })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiProperty({ description: 'Whether announcement is active', default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
