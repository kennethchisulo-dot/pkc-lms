import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto, RefreshTokenResponseDto } from './dto/auth-response.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<AuthResponseDto>;
    getCurrentUser(user: any): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: any;
            email: any;
            firstName: any;
            lastName: any;
            phone: any;
            isActive: any;
            createdAt: any;
        };
    }>;
    refreshToken(body: {
        refresh_token: string;
    }): Promise<{
        statusCode: number;
        message: string;
        data: RefreshTokenResponseDto;
    }>;
    logout(user: any): Promise<{
        statusCode: number;
        message: string;
        data: null;
    }>;
    changePassword(user: any, changePasswordDto: ChangePasswordDto): Promise<{
        statusCode: number;
        message: string;
        data: null;
    }>;
}
