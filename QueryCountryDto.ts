import { IsOptional, IsArray, IsEnum, IsString, IsNumber, Min } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

enum LocationStatus {
  ACTIVE = 'ACTIVE',
  DEACTIVE = 'DEACTIVE', // Note: keeping your original naming
  DELETED = 'DELETED',
  PENDING = 'PENDING',
}

export class QueryCountryDto {
  @ApiPropertyOptional({ description: 'Page number', minimum: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Items per page', minimum: 1, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 10;

  @ApiPropertyOptional({ description: 'Offset for pagination' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  offset?: number;

  @ApiPropertyOptional({ description: 'Search keyword' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ 
    description: 'Status filter', 
    enum: LocationStatus,
    isArray: true,
    example: ['ACTIVE', 'DEACTIVE']
  })
  @IsOptional()
  @IsArray()
  @IsEnum(LocationStatus, { each: true })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return [value];
    }
    return value;
  })
  status?: LocationStatus[];
}