import { CasesService } from './cases.service';
import { CreateCaseDto } from './dto/create-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';
export declare class CasesController {
    private casesService;
    constructor(casesService: CasesService);
    create(createCaseDto: CreateCaseDto, req: any): Promise<{
        success: boolean;
        data: {
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
        } & {
            status: import(".prisma/client").$Enums.CaseStatus;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            caseNumber: string;
            priority: import(".prisma/client").$Enums.Priority;
            caseType: string;
            clientId: string | null;
            opposingParty: string | null;
            jurisdiction: string | null;
            estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
            billedAmount: import("@prisma/client/runtime/library").Decimal | null;
            openedDate: Date;
            dueDate: Date | null;
            closedDate: Date | null;
            createdById: string;
            updatedById: string | null;
            assignedToId: string | null;
        };
    }>;
    findAll(skip?: number, take?: number): Promise<{
        success: boolean;
        data: {
            data: ({
                assignedTo: {
                    id: string;
                    email: string;
                    firstName: string;
                    lastName: string;
                } | null;
            } & {
                status: import(".prisma/client").$Enums.CaseStatus;
                description: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                caseNumber: string;
                priority: import(".prisma/client").$Enums.Priority;
                caseType: string;
                clientId: string | null;
                opposingParty: string | null;
                jurisdiction: string | null;
                estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
                billedAmount: import("@prisma/client/runtime/library").Decimal | null;
                openedDate: Date;
                dueDate: Date | null;
                closedDate: Date | null;
                createdById: string;
                updatedById: string | null;
                assignedToId: string | null;
            })[];
            total: number;
            skip: number;
            take: number;
        };
    }>;
    getStats(): Promise<{
        success: boolean;
        data: {
            openCases: number;
            activeCases: number;
            closedCases: number;
            totalCases: number;
        };
    }>;
    findByStatus(status: string, skip?: number, take?: number): Promise<{
        success: boolean;
        data: ({
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
        } & {
            status: import(".prisma/client").$Enums.CaseStatus;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            caseNumber: string;
            priority: import(".prisma/client").$Enums.Priority;
            caseType: string;
            clientId: string | null;
            opposingParty: string | null;
            jurisdiction: string | null;
            estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
            billedAmount: import("@prisma/client/runtime/library").Decimal | null;
            openedDate: Date;
            dueDate: Date | null;
            closedDate: Date | null;
            createdById: string;
            updatedById: string | null;
            assignedToId: string | null;
        })[];
    }>;
    findByAssignee(userId: string, skip?: number, take?: number): Promise<{
        success: boolean;
        data: ({
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
        } & {
            status: import(".prisma/client").$Enums.CaseStatus;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            caseNumber: string;
            priority: import(".prisma/client").$Enums.Priority;
            caseType: string;
            clientId: string | null;
            opposingParty: string | null;
            jurisdiction: string | null;
            estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
            billedAmount: import("@prisma/client/runtime/library").Decimal | null;
            openedDate: Date;
            dueDate: Date | null;
            closedDate: Date | null;
            createdById: string;
            updatedById: string | null;
            assignedToId: string | null;
        })[];
    }>;
    findOne(id: string): Promise<{
        success: boolean;
        data: ({
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
            contacts: ({} & {
                role: string;
                id: string;
                caseId: string;
                contactId: string;
                addedAt: Date;
            })[];
            documents: {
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
            tasks: ({
                assignedTo: {
                    id: string;
                    firstName: string;
                    lastName: string;
                } | null;
            } & {
                status: import(".prisma/client").$Enums.TaskStatus;
                description: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                priority: import(".prisma/client").$Enums.Priority;
                dueDate: Date | null;
                assignedToId: string | null;
                caseId: string;
                completedDate: Date | null;
            })[];
            notes: {
                content: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdById: string;
                caseId: string;
                noteType: string;
            }[];
            history: {
                id: string;
                createdAt: Date;
                action: string;
                caseId: string;
                fieldChanged: string | null;
                oldValue: string | null;
                newValue: string | null;
                changedById: string;
            }[];
        } & {
            status: import(".prisma/client").$Enums.CaseStatus;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            caseNumber: string;
            priority: import(".prisma/client").$Enums.Priority;
            caseType: string;
            clientId: string | null;
            opposingParty: string | null;
            jurisdiction: string | null;
            estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
            billedAmount: import("@prisma/client/runtime/library").Decimal | null;
            openedDate: Date;
            dueDate: Date | null;
            closedDate: Date | null;
            createdById: string;
            updatedById: string | null;
            assignedToId: string | null;
        }) | null;
    }>;
    update(id: string, updateCaseDto: UpdateCaseDto, req: any): Promise<{
        success: boolean;
        data: {
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
        } & {
            status: import(".prisma/client").$Enums.CaseStatus;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            caseNumber: string;
            priority: import(".prisma/client").$Enums.Priority;
            caseType: string;
            clientId: string | null;
            opposingParty: string | null;
            jurisdiction: string | null;
            estimatedValue: import("@prisma/client/runtime/library").Decimal | null;
            billedAmount: import("@prisma/client/runtime/library").Decimal | null;
            openedDate: Date;
            dueDate: Date | null;
            closedDate: Date | null;
            createdById: string;
            updatedById: string | null;
            assignedToId: string | null;
        };
    }>;
    remove(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
