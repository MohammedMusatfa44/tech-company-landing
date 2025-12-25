'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/locale-provider';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import logoImage from '@/app/logo.png';

export function Navbar() {
	const [mounted, setMounted] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const { theme, setTheme } = useTheme();
	const { locale, setLocale, messages } = useLocale();

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const toggleLocale = () => {
		setLocale(locale === 'en' ? 'ar' : 'en');
	};

	const navLinks = [
		{ href: '/', key: 'home' },
		{ href: '/about', key: 'about' },
		{ href: '/services', key: 'services' },
		{ href: '/reviews', key: 'reviews' },
		{ href: '/team', key: 'team' },
		{ href: '/contact', key: 'contact' },
	];

	return (
		<motion.nav
			initial={{ y: -100 }}
			animate={{ y: 0 }}
			transition={{ duration: 0.3 }}
			className={cn(
				'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
				scrolled
					? 'bg-background/80 backdrop-blur-md shadow-lg border-b border-border'
					: 'bg-transparent'
			)}
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16 md:h-20">
					{/* Logo - Fully Responsive */}
					<Link
						href="/"
						className="flex items-center space-x-2 rtl:space-x-reverse"
					>
						<motion.div
							className="relative w-20 h-20 xs:w-22 xs:h-22 sm:w-22 sm:h-22 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-32 xl:h-32 2xl:w-38 2xl:h-38 back"
							whileHover={{
								scale: 1.1,
								rotate: 5,
							}}
							transition={{
								type: 'spring',
								stiffness: 300,
							}}
						>
							<Image
								src={logoImage}
								alt="Logo"
								width={96}
								height={96}
								className="w-full h-full object-contain brightness-50 invert [filter:drop-shadow(6px_3px_8px_#183fb8)] dark:brightness-100 dark:invert-0 dark:[filter:none] transition-all duration-300"
								priority
								sizes="(max-width: 320px) 32px, (max-width: 640px) 36px, (max-width: 768px) 40px, (max-width: 1024px) 48px, (max-width: 1280px) 64px, (max-width: 1536px) 80px, 96px"
							/>
						</motion.div>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
						{navLinks.map((link) => (
							<Link
								key={link.key}
								href={link.href}
								className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent transition-colors"
							>
								{
									messages
										.nav[
										link.key as keyof typeof messages.nav
									]
								}
							</Link>
						))}
					</div>

					{/* Actions */}
					<div className="flex items-center space-x-2 rtl:space-x-reverse">
						{/* Language Switcher */}
						<Button
							variant="ghost"
							size="icon"
							onClick={toggleLocale}
							className="h-9 w-9"
							aria-label="Toggle language"
						>
							<motion.div
								animate={{
									rotate: [
										0,
										360,
									],
								}}
								transition={{
									duration: 20,
									repeat: Infinity,
									ease: 'linear',
								}}
							>
								<Globe className="h-4 w-4" />
							</motion.div>
							<span className="ml-1 text-xs">
								{locale.toUpperCase()}
							</span>
						</Button>

						{/* Theme Toggle */}
						{mounted && (
							<Button
								variant="ghost"
								size="icon"
								onClick={() =>
									setTheme(
										theme ===
											'dark'
											? 'light'
											: 'dark'
									)
								}
								className="h-9 w-9"
								aria-label="Toggle theme"
							>
								{theme ===
								'dark' ? (
									<motion.div
										animate={{
											rotate: [
												0,
												360,
											],
											scale: [
												1,
												1.1,
												1,
											],
										}}
										transition={{
											rotate: {
												duration: 10,
												repeat: Infinity,
												ease: 'linear',
											},
											scale: {
												duration: 2,
												repeat: Infinity,
												ease: 'easeInOut',
											},
										}}
									>
										<Sun className="h-4 w-4" />
									</motion.div>
								) : (
									<motion.div
										animate={{
											y: [
												0,
												-3,
												0,
											],
											opacity: [
												0.8,
												1,
												0.8,
											],
										}}
										transition={{
											duration: 2,
											repeat: Infinity,
											ease: 'easeInOut',
										}}
									>
										<Moon className="h-4 w-4" />
									</motion.div>
								)}
							</Button>
						)}

						{/* Mobile Menu Button */}
						<Button
							variant="ghost"
							size="icon"
							className="md:hidden h-9 w-9"
							onClick={() =>
								setMobileMenuOpen(
									!mobileMenuOpen
								)
							}
							aria-label="Toggle menu"
						>
							{mobileMenuOpen ? (
								<X className="h-5 w-5" />
							) : (
								<Menu className="h-5 w-5" />
							)}
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.div
						initial={{
							opacity: 0,
							height: 0,
						}}
						animate={{
							opacity: 1,
							height: 'auto',
						}}
						exit={{ opacity: 0, height: 0 }}
						transition={{ duration: 0.2 }}
						className="md:hidden border-t border-border bg-background/95 backdrop-blur-md"
					>
						<div className="container mx-auto px-4 py-4 space-y-2">
							{navLinks.map(
								(link) => (
									<Link
										key={
											link.key
										}
										href={
											link.href
										}
										onClick={() =>
											setMobileMenuOpen(
												false
											)
										}
										className="block px-4 py-2 rounded-md text-base font-medium text-foreground/80 hover:text-foreground hover:bg-accent transition-colors"
									>
										{
											messages
												.nav[
												link.key as keyof typeof messages.nav
											]
										}
									</Link>
								)
							)}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.nav>
	);
}
