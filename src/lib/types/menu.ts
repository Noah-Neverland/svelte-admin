/**
 * 菜单项类型
 */
export interface MenuItem {
	id: string;
	name: string;
	icon?: string;
	path?: string;
	component?: string;
	children?: MenuItem[];
	meta?: MenuMeta;
}

/**
 * 菜单元数据
 */
export interface MenuMeta {
	requiresAuth?: boolean;
	roles?: string[];
	hidden?: boolean;
	badge?: string | number;
	order?: number;
}

