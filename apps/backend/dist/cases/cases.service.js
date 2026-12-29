"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CasesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let CasesService = class CasesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCaseDto, userId) {
        const data = {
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
    async findOne(id) {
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
    async update(id, updateCaseDto, userId) {
        const data = {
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
    async remove(id) {
        return this.prisma.case.delete({
            where: { id },
        });
    }
    async findByStatus(status, skip = 0, take = 10) {
        return this.prisma.case.findMany({
            where: { status: status },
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
    async findByAssignee(userId, skip = 0, take = 10) {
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
};
exports.CasesService = CasesService;
exports.CasesService = CasesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CasesService);
//# sourceMappingURL=cases.service.js.map