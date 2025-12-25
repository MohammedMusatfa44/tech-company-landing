import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { LocaleProvider } from '@/components/locale-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'TechCo - Innovative Tech Solutions',
	description:
		'Leading provider of innovative technology solutions for businesses',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={inter.className}>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
				>
					<LocaleProvider>
						{children}
					</LocaleProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
