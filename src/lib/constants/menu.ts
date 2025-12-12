import type { MenuItem } from '$types/menu';

/**
 * 系统菜单配置
 */
export const MENU_ITEMS: MenuItem[] = [
	{
		id: 'dashboard',
		name: '仪表盘',
		icon: 'LayoutDashboard',
		path: '/admin/dashboard',
		meta: {
			requiresAuth: true,
			order: 1
		}
	},
	{
		id: 'users',
		name: '用户管理',
		icon: 'Users',
		path: '/admin/users',
		meta: {
			requiresAuth: true,
			roles: ['admin', 'operator'],
			order: 2
		}
	},
	{
		id: 'roles',
		name: '角色权限',
		icon: 'Shield',
		path: '/admin/roles',
		meta: {
			requiresAuth: true,
			roles: ['admin'],
			order: 3
		}
	},
	{
		id: 'settings',
		name: '系统设置',
		icon: 'Settings',
		children: [
			{
				id: 'settings-basic',
				name: '基础配置',
				path: '/admin/settings/basic',
				meta: {
					requiresAuth: true,
					roles: ['admin']
				}
			},
			{
				id: 'settings-logs',
				name: '操作日志',
				path: '/admin/settings/logs',
				meta: {
					requiresAuth: true,
					roles: ['admin']
				}
			}
		],
		meta: {
			requiresAuth: true,
			roles: ['admin'],
			order: 4
		}
	}
];

