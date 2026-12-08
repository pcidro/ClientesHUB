import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientsService } from './clients.service.js';
import { createClientDto } from './dto/createClientDto.js';
import { updateClientDto } from './dto/updateClientDto.js';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientService: ClientsService) {}

  @Get()
  findAllClients() {
    return this.clientService.findAll();
  }

  @Get('healthy')
  Healthy() {
    return this.clientService.healthy();
  }

  @Post()
  createClient(@Body() body: createClientDto) {
    return this.clientService.createClient(body);
  }

  @Get(':id')
  findOneClient(@Param('id', ParseUUIDPipe) id: string) {
    return this.clientService.findOneClient(id);
  }

  @Patch(':id')
  updateClient(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: updateClientDto,
  ) {
    return this.clientService.updateClient(id, body);
  }

  @Delete(':id')
  deleteClient(@Param('id', ParseUUIDPipe) id: string) {
    return this.clientService.deleteClient(id);
  }
}
