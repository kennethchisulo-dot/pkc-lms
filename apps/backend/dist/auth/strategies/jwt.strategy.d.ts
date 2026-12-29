import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
export interface JwtPayload {
    sub: string;
    email: string;
    iat: number;
    exp: number;
}
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate(payload: JwtPayload): Promise<({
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
    }) | null>;
}
export {};
