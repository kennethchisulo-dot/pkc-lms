import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async createDocument(caseId: string, documentData: any, userId: string) {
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

  async findDocumentsByCase(caseId: string) {
    return this.prisma.caseDocument.findMany({
      where: { caseId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findDocumentById(documentId: string) {
    return this.prisma.caseDocument.findUnique({
      where: { id: documentId },
    });
  }

  async deleteDocument(documentId: string) {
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

  async searchDocuments(searchTerm: string) {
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
}
