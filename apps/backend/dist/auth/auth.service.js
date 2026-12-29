"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const argon2 = __importStar(require("argon2"));
const prisma_service_1 = require("../database/prisma.service");
let AuthService = AuthService_1 = class AuthService {
    constructor(prisma, jwtService, configService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.logger = new common_1.Logger(AuthService_1.name);
    }
    async login(loginDto) {
        const { email, password } = loginDto;
        const user = await this.prisma.user.findUnique({
            where: { email },
            include: {
                roles: {
                    include: {
                        role: {
                            include: {
                                permissions: {
                                    include: {
                                        permission: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!user) {
            this.logger.warn(`Login attempt with non-existent email: ${email}`);
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (!user.isActive) {
            this.logger.warn(`Login attempt with inactive user: ${email}`);
            throw new common_1.UnauthorizedException('User account is disabled');
        }
        if (user.isLocked) {
            const now = new Date();
            if (user.lockedUntil && user.lockedUntil > now) {
                this.logger.warn(`Login attempt with locked user: ${email}`);
                throw new common_1.UnauthorizedException('User account is locked. Please try again later.');
            }
            else {
                await this.prisma.user.update({
                    where: { id: user.id },
                    data: { isLocked: false, lockedUntil: null, failedLoginAttempts: 0 },
                });
            }
        }
        const isPasswordValid = await argon2.verify(user.passwordHash, password);
        if (!isPasswordValid) {
            const failedAttempts = user.failedLoginAttempts + 1;
            const maxAttempts = 5;
            const shouldLock = failedAttempts >= maxAttempts;
            await this.prisma.user.update({
                where: { id: user.id },
                data: {
                    failedLoginAttempts: failedAttempts,
                    isLocked: shouldLock,
                    lockedUntil: shouldLock
                        ? new Date(Date.now() + 30 * 60 * 1000)
                        : null,
                },
            });
            this.logger.warn(`Failed login attempt for user: ${email} (attempt ${failedAttempts})`);
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (user.mustChangePassword) {
            throw new common_1.BadRequestException('You must change your password before proceeding');
        }
        await this.prisma.user.update({
            where: { id: user.id },
            data: {
                failedLoginAttempts: 0,
                lastLogin: new Date(),
            },
        });
        const tokens = await this.generateTokens(user);
        await this.prisma.session.create({
            data: {
                userId: user.id,
                token: tokens.access_token,
                refreshToken: tokens.refresh_token,
                expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
            },
        });
        this.logger.log(`User logged in successfully: ${email}`);
        return {
            access_token: tokens.access_token,
            refresh_token: tokens.refresh_token,
            expires_in: 86400,
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                isActive: user.isActive,
            },
        };
    }
    async refreshToken(refreshToken) {
        try {
            const decoded = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });
            const session = await this.prisma.session.findUnique({
                where: { refreshToken },
            });
            if (!session || !session.isActive) {
                throw new common_1.UnauthorizedException('Invalid refresh token');
            }
            const user = await this.prisma.user.findUnique({
                where: { id: decoded.sub },
            });
            if (!user || !user.isActive) {
                throw new common_1.UnauthorizedException('User not found or inactive');
            }
            const accessToken = this.jwtService.sign({ sub: user.id, email: user.email }, { expiresIn: this.configService.get('JWT_EXPIRATION', '24h') });
            this.logger.log(`Token refreshed for user: ${user.email}`);
            return {
                access_token: accessToken,
                expires_in: 86400,
            };
        }
        catch (error) {
            this.logger.error('Invalid refresh token', error);
            throw new common_1.UnauthorizedException('Invalid or expired refresh token');
        }
    }
    async logout(userId, token) {
        await this.prisma.session.updateMany({
            where: { userId, token },
            data: { isActive: false, revokedAt: new Date() },
        });
        this.logger.log(`User logged out: ${userId}`);
    }
    async changePassword(userId, changePasswordDto) {
        const { currentPassword, newPassword, confirmPassword } = changePasswordDto;
        if (newPassword !== confirmPassword) {
            throw new common_1.BadRequestException('Passwords do not match');
        }
        if (newPassword === currentPassword) {
            throw new common_1.BadRequestException('New password must be different from current password');
        }
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('User not found');
        }
        const isPasswordValid = await argon2.verify(user.passwordHash, currentPassword);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Current password is incorrect');
        }
        const newPasswordHash = await argon2.hash(newPassword);
        await this.prisma.user.update({
            where: { id: userId },
            data: {
                passwordHash: newPasswordHash,
                passwordChangedAt: new Date(),
                mustChangePassword: false,
            },
        });
        this.logger.log(`Password changed for user: ${user.email}`);
    }
    async generateTokens(user) {
        const payload = { sub: user.id, email: user.email };
        const access_token = this.jwtService.sign(payload, {
            expiresIn: this.configService.get('JWT_EXPIRATION', '24h'),
        });
        const refresh_token = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION', '7d'),
        });
        return { access_token, refresh_token };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map