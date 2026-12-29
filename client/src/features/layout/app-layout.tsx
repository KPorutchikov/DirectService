'use client';

import { queryClient } from '@/shared/api/query-client';
import { SidebarProvider } from '@/shared/components/ui/sidebar';
import { Toaster } from '@/shared/components/ui/sonner';
import { QueryClientProvider } from '@tanstack/react-query';
import Header from '../header/header';
import { AppSidebar } from '../sidebar/app-sidebar';

export default function Layout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<QueryClientProvider client={queryClient}>
			<SidebarProvider>
				<div className="flex h-screen w-full">
					<AppSidebar />
					<div className="flex-1 flex flex-col min-w-0">
						<Header />
						<main className="flex-1 overflow-auto p-10">{children}</main>
						<Toaster position="top-center" duration={5000} richColors={true} />
					</div>
				</div>
			</SidebarProvider>
		</QueryClientProvider>
	);
}
