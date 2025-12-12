import { writable } from 'svelte/store';
import type { User } from '$types/user';

/**
 * 当前登录用户信息
 */
export const currentUser = writable<User | null>(null);

/**
 * 用户是否已登录
 */
export const isAuthenticated = writable(false);

/**
 * 设置用户信息
 */
export function setUser(user: User | null) {
	currentUser.set(user);
	isAuthenticated.set(!!user);
}

/**
 * 清除用户信息（登出）
 */
export function clearUser() {
	currentUser.set(null);
	isAuthenticated.set(false);
}

