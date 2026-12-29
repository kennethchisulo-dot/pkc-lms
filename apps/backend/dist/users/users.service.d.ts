import { PrismaService } from '../database/prisma.service';
export declare class UsersService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    findAll(skip?: number, take?: number, filter?: {
        isActive?: boolean;
    }): Promise<{
        data: {
            id: string;
            email: string;
            username: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            isActive: boolean;
            lastLogin: Date | null;
            createdAt: Date;
        }[];
        pagination: {
            skip: number;
            take: number;
            total: number;
            pages: number;
        };
    }>;
    findOne(id: string): Promise<{
        roles: ({
            role: {
                permissions: ({
                    permission: {
                        description: string | null;
                        id: string;
                        isActive: boolean;
                        createdAt: Date;
                        updatedAt: Date;
                        name: string;
                        code: string;
                        isSystem: boolean;
                        resource: string;
                        action: string;
                    };
                } & {
                    id: string;
                    roleId: string;
                    permissionId: string;
                    grantedAt: Date;
                    grantedBy: string | null;
                })[];
            } & {
                description: string | null;
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                code: string;
                level: number;
                isSystem: boolean;
            };
        } & {
            id: string;
            userId: string;
            roleId: string;
            assignedAt: Date;
            assignedBy: string | null;
        })[];
    } & {
        id: string;
        email: string;
        username: string;
        passwordHash: string;
        passwordSalt: string;
        firstName: string;
        lastName: string;
        middleName: string | null;
        avatar: string | null;
        phone: string | null;
        isActive: boolean;
        isLocked: boolean;
        lockedUntil: Date | null;
        failedLoginAttempts: number;
        passwordChangedAt: Date | null;
        lastLogin: Date | null;
        mustChangePassword: boolean;
        mfaEnabled: boolean;
        mfaSecret: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findByEmail(email: string): Promise<({
        roles: ({
            role: {
                description: string | null;
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                code: string;
                level: number;
                isSystem: boolean;
            };
        } & {
            id: string;
            userId: string;
            roleId: string;
            assignedAt: Date;
            assignedBy: string | null;
        })[];
    } & {
        id: string;
        email: string;
        username: string;
        passwordHash: string;
        passwordSalt: string;
        firstName: string;
        lastName: string;
        middleName: string | null;
        avatar: string | null;
        phone: string | null;
        isActive: boolean;
        isLocked: boolean;
        lockedUntil: Date | null;
        failedLoginAttempts: number;
        passwordChangedAt: Date | null;
        lastLogin: Date | null;
        mustChangePassword: boolean;
        mfaEnabled: boolean;
        mfaSecret: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }) | null>;
    create(createUserDto: {
        email: string;
        username: string;
        firstName: string;
        lastName: string;
        password?: string;
        phone?: string;
    }): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    }>;
    update(id: string, updateUserDto: {
        firstName?: string;
        lastName?: string;
        phone?: string;
        isActive?: boolean;
    }): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        isActive: boolean;
    }>;
    delete(id: string): Promise<void>;
    assignRole(userId: string, roleId: string): Promise<void>;
    removeRole(userId: string, roleId: string): Promise<void>;
    private hashPassword;
}
