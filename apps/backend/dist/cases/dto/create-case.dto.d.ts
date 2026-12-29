export declare class CreateCaseDto {
    caseNumber: string;
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    caseType: string;
    clientId?: string;
    opposingParty?: string;
    jurisdiction?: string;
    estimatedValue?: number;
    assignedToId?: string;
    dueDate?: Date;
}
