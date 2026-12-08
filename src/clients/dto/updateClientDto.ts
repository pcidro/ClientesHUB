import { PartialType } from '@nestjs/mapped-types';
import { createClientDto } from './createClientDto.js';

export class updateClientDto extends PartialType(createClientDto) {}
