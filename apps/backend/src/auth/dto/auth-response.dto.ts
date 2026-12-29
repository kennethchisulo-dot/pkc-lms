import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token (valid for 24 hours)',
  })
  access_token!: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT refresh token (valid for 7 days)',
  })
  refresh_token!: string;

  @ApiProperty({
    example: 86400,
    description: 'Access token expiration in seconds',
  })
  expires_in!: number;

  @ApiProperty({
    example: {
      id: 'user-123',
      email: 'admin@pkclegalpractitioners.com',
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
    },
    description: 'User information',
  })
  user!: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
  };
}

export class RefreshTokenResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'New JWT access token',
  })
  access_token!: string;

  @ApiProperty({
    example: 86400,
    description: 'Access token expiration in seconds',
  })
  expires_in!: number;
}
