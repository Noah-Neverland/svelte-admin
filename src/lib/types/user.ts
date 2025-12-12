/**
 * 用户信息类型
 */
export interface User {
	id: number;
	username: string;
	email: string;
	phone?: string;
	avatar?: string;
	roles: string[];
	status: 0 | 1; // 0: 禁用, 1: 启用
	createdAt: string;
	updatedAt?: string;
}

/**
 * 登录请求参数
 */
export interface LoginRequest {
	username: string;
	password: string;
	captcha?: string;
}

/**
 * 登录响应
 */
export interface LoginResponse {
	user: User;
	accessToken: string;
	refreshToken: string;
	expiresIn: number;
}

