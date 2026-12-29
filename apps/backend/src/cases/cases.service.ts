import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateCaseDto } from './dto/create-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';

@Injectable()
export class CasesService {
  constructor(private prisma: PrismaService) {}

  async create(createCaseDto: CreateCaseDto, userId: string) {
    const data: any = {
      caseNumber: createCaseDto.caseNumber,
      title: createCaseDto.title,
      caseType: createCaseDto.caseType,
      description: createCaseDto.description,
      status: createCaseDto.status,
      priority: createCaseDto.priority,
      clientId: createCaseDto.clientId,
      opposingParty: createCaseDto.opposingParty,
      jurisdiction: createCaseDto.jurisdiction,
      estimatedValue: createCaseDto.estimatedValue,
      dueDate: createCaseDto.dueDate,
      createdById: userId,
      updatedById: userId,
    };
    if (createCaseDto.assignedToId) {
      data.assignedToId = createCaseDto.assignedToId;
    }
    return this.prisma.case.create({
      data,
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll(skip = 0, take = 10) {
    const [data, total] = await Promise.all([
      this.prisma.case.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          assignedTo: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      }),
      this.prisma.case.count(),
    ]);

    return { data, total, skip, take };
  }

  async findOne(id: string) {
    return this.prisma.case.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        contacts: {
          include: {
            case: false,
          },
        },
        documents: true,
        tasks: {
          include: {
            assignedTo: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        notes: true,
        history: true,
      },
    });
  }

  async update(id: string, updateCaseDto: UpdateCaseDto, userId: string) {
    const data: any = {
      title: updateCaseDto.title,
      description: updateCaseDto.description,
      status: updateCaseDto.status,
      priority: updateCaseDto.priority,
      caseType: updateCaseDto.caseType,
      clientId: updateCaseDto.clientId,
      opposingParty: updateCaseDto.opposingParty,
      jurisdiction: updateCaseDto.jurisdiction,
      estimatedValue: updateCaseDto.estimatedValue,
      billedAmount: updateCaseDto.billedAmount,
      dueDate: updateCaseDto.dueDate,
      closedDate: updateCaseDto.closedDate,
      updatedById: userId,
    };
    if (updateCaseDto.assignedToId) {
      data.assignedToId = updateCaseDto.assignedToId;
    }
    return this.prisma.case.update({
      where: { id },
      data,
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    return this.prisma.case.delete({
      where: { id },
    });
  }

  async findByStatus(status: string, skip = 0, take = 10) {
    return this.prisma.case.findMany({
      where: { status: status as any },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async findByAssignee(userId: string, skip = 0, take = 10) {
    return this.prisma.case.findMany({
      where: { assignedToId: userId },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async getCaseStats() {
    const [openCases, activeCases, closedCases, totalCases] = await Promise.all([
      this.prisma.case.count({ where: { status: 'OPEN' } }),
      this.prisma.case.count({ where: { status: 'ACTIVE' } }),
      this.prisma.case.count({ where: { status: 'CLOSED' } }),
      this.prisma.case.count(),
    ]);

    return {
      openCases,
      activeCases,
      closedCases,
      totalCases,
    };
  }
}
