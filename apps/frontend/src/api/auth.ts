import client from './client';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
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

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await client.post('/auth/login', credentials);
    return response.data.data;
  },

  me: async () => {
    const response = await client.get('/auth/me');
    return response.data.data;
  },

  refreshToken: async (refreshToken: string) => {
    const response = await client.post('/auth/refresh-token', {
      refresh_token: refreshToken,
    });
    return response.data.data;
  },

  logout: async () => {
    await client.post('/auth/logout');
  },

  changePassword: async (data: ChangePasswordRequest) => {
    await client.post('/auth/change-password', data);
  },
};

export default authApi;
