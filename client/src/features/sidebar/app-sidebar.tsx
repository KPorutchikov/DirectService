'use client';
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarTrigger,
} from '@/shared/components/ui/sidebar';
import { routes } from '@/shared/routes';
import { AlertTriangle, CircleUserRound, Home, ListTodo, Plus, TableColumnsSplit } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
	{ href: routes.home, lable: 'Главная', icon: Home },
	{ href: routes.departments, lable: 'Департаменты', icon: TableColumnsSplit },
	{ href: routes.locations, lable: 'Локации', icon: Plus },
	{ href: routes.positions, lable: 'Позиции', icon: CircleUserRound },
	{ href: routes.todo, lable: 'Список дел', icon: ListTodo },
	{ href: routes.errorTest, lable: 'Тест ошибок', icon: AlertTriangle },
];

export function AppSidebar() {
	const pathName = usePathname();

	return (
		<Sidebar collapsible="icon">
			<SidebarHeader className="pl-5">
				<SidebarTrigger />
			</SidebarHeader>
			<SidebarContent className="py-4">
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu className="space-y-1">
							{menuItems.map((item) => {
								const isActive = pathName === item.href || pathName.startsWith(item.href + '/');
								return (
									<SidebarMenuItem key={item.href}>
										<SidebarMenuButton
											isActive={isActive}
											tooltip={item.lable}
											className={isActive ? 'bg-blue-600! text-white! font-semibold shadow-md hover:bg-blue-700! transition-colors' : 'hover:bg-gray-400 transition-colors'}
											//className="hover:bg-gray-400 transition-colors"
										>
											<Link href={item.href} className="flex items-center gap-3">
												<item.icon className="h-5 w-5" />
												<span>{item.lable}</span>
											</Link>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	);
}
