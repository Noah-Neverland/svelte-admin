import { writable } from 'svelte/store';

/**
 * 侧边栏状态管理
 * true: 展开, false: 收缩
 */
export const sidebarCollapsed = writable(false);

/**
 * 移动端侧边栏状态
 * true: 显示, false: 隐藏
 */
export const mobileSidebarOpen = writable(false);

/**
 * 切换侧边栏状态
 */
export function toggleSidebar() {
	sidebarCollapsed.update((collapsed) => !collapsed);
}

/**
 * 切换移动端侧边栏
 */
export function toggleMobileSidebar() {
	mobileSidebarOpen.update((open) => !open);
}

