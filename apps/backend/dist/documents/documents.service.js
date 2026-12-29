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
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let DocumentsService = class DocumentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createDocument(caseId, documentData, userId) {
        return this.prisma.caseDocument.create({
            data: {
                caseId,
                fileName: documentData.fileName,
                fileType: documentData.fileType,
                fileSize: documentData.fileSize,
                storageKey: documentData.storageKey,
                documentType: documentData.documentType,
                description: documentData.description,
                uploadedById: userId,
            },
        });
    }
    async findDocumentsByCase(caseId) {
        return this.prisma.caseDocument.findMany({
            where: { caseId },
            orderBy: { uploadedAt: 'desc' },
        });
    }
    async findDocumentById(documentId) {
        return this.prisma.caseDocument.findUnique({
            where: { id: documentId },
        });
    }
    async deleteDocument(documentId) {
        return this.prisma.caseDocument.delete({
            where: { id: documentId },
        });
    }
    async getDocumentStats() {
        const [totalDocuments, documentsThisMonth] = await Promise.all([
            this.prisma.caseDocument.count(),
            this.prisma.caseDocument.count({
                where: {
                    uploadedAt: {
                        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                    },
                },
            }),
        ]);
        const totalSize = await this.prisma.caseDocument.aggregate({
            _sum: {
                fileSize: true,
            },
        });
        return {
            totalDocuments,
            documentsThisMonth,
            totalStorageUsedBytes: totalSize._sum.fileSize || 0,
        };
    }
    async searchDocuments(searchTerm) {
        return this.prisma.caseDocument.findMany({
            where: {
                OR: [
                    { fileName: { contains: searchTerm, mode: 'insensitive' } },
                    { documentType: { contains: searchTerm, mode: 'insensitive' } },
                    { description: { contains: searchTerm, mode: 'insensitive' } },
                ],
            },
            orderBy: { uploadedAt: 'desc' },
            take: 20,
        });
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map