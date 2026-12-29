import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    findAll(skip?: number, take?: number): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        };
    }>;
    findOne(id: string): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        };
    }>;
    create(createUserDto: any): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        };
    }>;
    update(id: string, updateUserDto: any): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            isActive: boolean;
        };
    }>;
    delete(id: string): Promise<{
        statusCode: number;
        message: string;
        data: null;
    }>;
    assignRole(userId: string, roleId: string): Promise<{
        statusCode: number;
        message: string;
        data: null;
    }>;
    removeRole(userId: string, roleId: string): Promise<{
        statusCode: number;
        message: string;
        data: null;
    }>;
}
