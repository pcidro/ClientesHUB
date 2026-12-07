import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Client } from './clients.entity.js';
import { createClientDto } from './dto/createClientDto.js';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  private clients: Client[] = [];

  async findAll() {
    const allClients = await this.prisma.cliente.findMany();
    return allClients;
  }

  async createClient(createClientDto: createClientDto) {
    const newClient = await this.prisma.cliente.create({
      data: {
        nome: createClientDto.nome,
        email: createClientDto.email,
        telefone: createClientDto.telefone,
      },
    });
    return newClient;
  }
}
