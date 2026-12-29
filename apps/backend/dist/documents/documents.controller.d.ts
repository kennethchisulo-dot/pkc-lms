import { DocumentsService } from './documents.service';
export declare class DocumentsController {
    private documentsService;
    constructor(documentsService: DocumentsService);
    uploadDocument(caseId: string, documentData: any, req: any): Promise<{
        success: boolean;
        data: {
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
        };
    }>;
    getDocumentsByCase(caseId: string): Promise<{
        success: boolean;
        data: {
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
        }[];
    }>;
    getDocument(documentId: string): Promise<{
        success: boolean;
        data: {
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
        } | null;
    }>;
    getStats(): Promise<{
        success: boolean;
        data: {
            totalDocuments: number;
            documentsThisMonth: number;
            totalStorageUsedBytes: number;
        };
    }>;
    searchDocuments(searchTerm: string): Promise<{
        success: boolean;
        data: {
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
        }[];
    }>;
    deleteDocument(documentId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
