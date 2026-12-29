export declare class AuthResponseDto {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        isActive: boolean;
    };
}
export declare class RefreshTokenResponseDto {
    access_token: string;
    expires_in: number;
}
