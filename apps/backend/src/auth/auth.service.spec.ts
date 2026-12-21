import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { AuthService } from './auth.service';
import { PrismaService } from '../database/prisma.service';

jest.mock('argon2');

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let configService: ConfigService;

  const mockUser = {
    id: 'user-123',
    email: 'test@example.com',
    username: 'testuser',
    firstName: 'Test',
    lastName: 'User',
    passwordHash: 'hashed-password',
    passwordSalt: 'salt',
    isActive: true,
    isLocked: false,
    lockedUntil: null,
    failedLoginAttempts: 0,
    mustChangePassword: false,
    lastLogin: null,
    createdAt: new Date(),
  };

  const mockLoginDto = {
    email: 'test@example.com',
    password: 'TestPassword123',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              findUnique: jest.fn(),
              update: jest.fn(),
            },
            session: {
              create: jest.fn(),
              findUnique: jest.fn(),
              updateMany: jest.fn(),
            },
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
            verify: jest.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) => {
              const config = {
                JWT_SECRET: 'test-secret',
                JWT_REFRESH_SECRET: 'test-refresh-secret',
                JWT_EXPIRATION: '24h',
                JWT_REFRESH_EXPIRATION: '7d',
              };
              return config[key];
            }),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
    jwtService = module.get<JwtService>(JwtService);
    configService = module.get<ConfigService>(ConfigService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should successfully login with valid credentials', async () => {
      const mockTokens = {
        access_token: 'access-token-123',
        refresh_token: 'refresh-token-123',
      };

      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(true);
      jest.spyOn(jwtService, 'sign').mockReturnValue(mockTokens.access_token);
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);
      jest.spyOn(prisma.session, 'create').mockResolvedValue({} as any);

      const result = await service.login(mockLoginDto);

      expect(result).toEqual({
        access_token: expect.any(String),
        refresh_token: expect.any(String),
        expires_in: 86400,
        user: {
          id: mockUser.id,
          email: mockUser.email,
          firstName: mockUser.firstName,
          lastName: mockUser.lastName,
          isActive: mockUser.isActive,
        },
      });

      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { email: mockLoginDto.email },
        include: expect.any(Object),
      });
    });

    it('should throw UnauthorizedException for non-existent user', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue(null);

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException for inactive user', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        isActive: false,
        roles: [],
      });

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(false);
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        UnauthorizedException,
      );

      // Verify failed login attempt was recorded
      expect(prisma.user.update).toHaveBeenCalled();
    });

    it('should increment failed login attempts', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        failedLoginAttempts: 2,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(false);
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        UnauthorizedException,
      );

      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: mockUser.id },
        data: {
          failedLoginAttempts: 3,
          isLocked: false,
          lockedUntil: null,
        },
      });
    });

    it('should lock account after 5 failed attempts', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        failedLoginAttempts: 4,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(false);
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        UnauthorizedException,
      );

      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: mockUser.id },
        data: {
          failedLoginAttempts: 5,
          isLocked: true,
          lockedUntil: expect.any(Date),
        },
      });
    });

    it('should throw BadRequestException if password change required', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        mustChangePassword: true,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(true);

      await expect(service.login(mockLoginDto)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should reset failed attempts on successful login', async () => {
      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        failedLoginAttempts: 3,
        roles: [],
      });

      jest.spyOn(argon2, 'verify').mockResolvedValue(true);
      jest.spyOn(jwtService, 'sign').mockReturnValue('token');
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);
      jest.spyOn(prisma.session, 'create').mockResolvedValue({} as any);

      await service.login(mockLoginDto);

      // Verify failed attempts reset
      expect(prisma.user.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            failedLoginAttempts: 0,
          }),
        }),
      );
    });
  });

  describe('refreshToken', () => {
    it('should successfully refresh token with valid refresh token', async () => {
      const refreshToken = 'valid-refresh-token';
      const newAccessToken = 'new-access-token';

      jest.spyOn(jwtService, 'verify').mockReturnValue({
        sub: 'user-123',
        email: 'test@example.com',
      });

      jest.spyOn(prisma.session, 'findUnique').mockResolvedValue({
        isActive: true,
      } as any);

      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
        ...mockUser,
        isActive: true,
      } as any);

      jest.spyOn(jwtService, 'sign').mockReturnValue(newAccessToken);

      const result = await service.refreshToken(refreshToken);

      expect(result).toEqual({
        access_token: newAccessToken,
        expires_in: 86400,
      });
    });

    it('should throw UnauthorizedException for invalid refresh token', async () => {
      jest.spyOn(jwtService, 'verify').mockThrow(new Error('Invalid token'));

      await expect(
        service.refreshToken('invalid-token'),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if session inactive', async () => {
      jest.spyOn(jwtService, 'verify').mockReturnValue({
        sub: 'user-123',
      });

      jest.spyOn(prisma.session, 'findUnique').mockResolvedValue({
        isActive: false,
      } as any);

      await expect(
        service.refreshToken('token'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('logout', () => {
    it('should successfully logout user', async () => {
      jest.spyOn(prisma.session, 'updateMany').mockResolvedValue({
        count: 1,
      } as any);

      await service.logout('user-123', 'token');

      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { userId: 'user-123', token: 'token' },
        data: { isActive: false, revokedAt: expect.any(Date) },
      });
    });
  });

  describe('changePassword', () => {
    it('should successfully change password', async () => {
      const changePasswordDto = {
        currentPassword: 'OldPassword123',
        newPassword: 'NewPassword123',
        confirmPassword: 'NewPassword123',
      };

      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue(mockUser);
      jest.spyOn(argon2, 'verify').mockResolvedValue(true);
      jest.spyOn(argon2, 'hash').mockResolvedValue('new-hashed-password');
      jest.spyOn(prisma.user, 'update').mockResolvedValue(mockUser);

      await service.changePassword('user-123', changePasswordDto);

      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: 'user-123' },
        data: {
          passwordHash: expect.any(String),
          passwordChangedAt: expect.any(Date),
          mustChangePassword: false,
        },
      });
    });

    it('should throw BadRequestException if passwords do not match', async () => {
      const changePasswordDto = {
        currentPassword: 'OldPassword123',
        newPassword: 'NewPassword123',
        confirmPassword: 'DifferentPassword123',
      };

      await expect(
        service.changePassword('user-123', changePasswordDto),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw UnauthorizedException if current password incorrect', async () => {
      const changePasswordDto = {
        currentPassword: 'WrongPassword123',
        newPassword: 'NewPassword123',
        confirmPassword: 'NewPassword123',
      };

      jest.spyOn(prisma.user, 'findUnique').mockResolvedValue(mockUser);
      jest.spyOn(argon2, 'verify').mockResolvedValue(false);

      await expect(
        service.changePassword('user-123', changePasswordDto),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
