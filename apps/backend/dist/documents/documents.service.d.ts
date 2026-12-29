import { PrismaService } from '../database/prisma.service';
export declare class DocumentsService {
    private prisma;
    constructor(prisma: PrismaService);
    createDocument(caseId: string, documentData: any, userId: string): Promise<{
        description: string | null;
        id: string;
        caseId: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        storageKey: string;
        documentType: string;
        uploadedAt: Date;
        uploadedById: string;
    }>;
    findDocumentsByCase(caseId: string): Promise<{
        description: string | null;
        id: string;
        caseId: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        storageKey: string;
        documentType: string;
        uploadedAt: Date;
        uploadedById: string;
    }[]>;
    findDocumentById(documentId: string): Promise<{
        description: string | null;
        id: string;
        caseId: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        storageKey: string;
        documentType: string;
        uploadedAt: Date;
        uploadedById: string;
    } | null>;
    deleteDocument(documentId: string): Promise<{
        description: string | null;
        id: string;
        caseId: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        storageKey: string;
        documentType: string;
        uploadedAt: Date;
        uploadedById: string;
    }>;
    getDocumentStats(): Promise<{
        totalDocuments: number;
        documentsThisMonth: number;
        totalStorageUsedBytes: number;
    }>;
    searchDocuments(searchTerm: string): Promise<{
        description: string | null;
        id: string;
        caseId: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        storageKey: string;
        documentType: string;
        uploadedAt: Date;
        uploadedById: string;
    }[]>;
}
