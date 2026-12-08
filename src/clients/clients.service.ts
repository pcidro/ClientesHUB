import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

import { createClientDto } from './dto/createClientDto.js';
import { Prisma } from '../generated/prisma/client.js';
import { updateClientDto } from './dto/updateClientDto.js';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  healthy() {
    return 'Api Working';
  }

  async findAll() {
    try {
      const allClients = await this.prisma.cliente.findMany();
      return allClients;
    } catch (error) {
      throw new InternalServerErrorException('Error fetching clients');
    }
  }

  async createClient(createClientDto: createClientDto) {
    const email = createClientDto.email.trim().toLowerCase();
    try {
      const alreadyEmail = await this.prisma.cliente.findUnique({
        where: {
          email: email,
        },
      });
      if (alreadyEmail) {
        throw new ConflictException('Email is already registered');
      }
      const newClient = await this.prisma.cliente.create({
        data: {
          nome: createClientDto.nome,
          email: email,
          telefone: createClientDto.telefone,
        },
      });
      return newClient;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          console.error('Unique constraint failed on:', error.meta?.target);
          throw new ConflictException('Email is already registered');
        }
      }
      throw error;
    }
  }

  async findOneClient(id: string) {
    try {
      const client = await this.prisma.cliente.findUnique({
        where: {
          id: id,
        },
      });

      if (!client) {
        throw new NotFoundException('Client not found');
      }

      return client;
    } catch (error) {
      throw error;
    }
  }

  async updateClient(id: string, body: updateClientDto) {
    const email = body.email?.trim().toLowerCase();
    try {
      await this.findOneClient(id);

      const dataUser: {
        nome?: string;
        email?: string;
        telefone?: string;
      } = {
        nome: body.nome || undefined,
        email: email || undefined,
        telefone: body.telefone || undefined,
      };

      return await this.prisma.cliente.update({
        where: { id },
        data: dataUser,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          console.error('Unique constraint failed on:', error.meta?.target);
          throw new ConflictException('Email is already registered');
        }
      }
      throw error;
    }
  }

  async deleteClient(id: string) {
    await this.findOneClient(id);

    return this.prisma.cliente.delete({
      where: {
        id,
      },
    });
  }
}
