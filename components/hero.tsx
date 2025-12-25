'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/locale-provider';
import { ArrowRight, Rocket } from 'lucide-react';
import Link from 'next/link';
import { AnimatedBackground } from '@/components/animated-background';

export function Hero() {
	const { messages } = useLocale();

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
				ease: 'easeOut',
			},
		},
	};

	return (
		<section
			id="home"
			className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
		>
			{/* Background Gradient */}
			<div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />

			{/* Animated Background Elements */}
			<AnimatedBackground />

			{/* Additional floating particles for hero */}
			<div className="absolute inset-0 overflow-hidden">
				{[...Array(8)].map((_, i) => (
					<motion.div
						key={`particle-${i}`}
						className="absolute w-1 h-1 bg-primary/30 rounded-full"
						style={{
							left: `${10 + i * 12}%`,
							top: `${
								20 +
								(i % 3) * 30
							}%`,
						}}
						animate={{
							y: [0, -40, 0],
							x: [
								0,
								Math.random() *
									30 -
									15,
								0,
							],
							opacity: [
								0.3, 0.7, 0.3,
							],
						}}
						transition={{
							duration:
								4 +
								Math.random() *
									2,
							repeat: Infinity,
							delay:
								Math.random() *
								2,
							ease: 'easeInOut',
						}}
					/>
				))}
			</div>

			<div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="max-w-4xl mx-auto text-center"
				>
					<motion.div
						variants={itemVariants}
						className="mb-6"
					>
						<motion.div
							className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-6 bg-primary/10 rounded-full"
							whileHover={{
								scale: 1.1,
								rotate: 5,
							}}
							transition={{
								type: 'spring',
								stiffness: 300,
							}}
						>
							<motion.div
								animate={{
									y: [
										0,
										-10,
										0,
									],
									rotate: [
										0,
										5,
										-5,
										0,
									],
								}}
								transition={{
									duration: 3,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
							>
								<Rocket className="w-8 h-8 md:w-10 md:h-10 text-primary" />
							</motion.div>
						</motion.div>
					</motion.div>

					<motion.h1
						variants={itemVariants}
						className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
					>
						<span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
							{messages.hero.title}
						</span>
					</motion.h1>

					<motion.p
						variants={itemVariants}
						className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
					>
						{messages.hero.subtitle}
					</motion.p>

					<motion.div
						variants={itemVariants}
						className="flex flex-row items-center justify-center gap-6"
					>
						<Button
							asChild
							size="lg"
							className="group relative text-base sm:text-lg px-8 sm:px-10 py-7 sm:py-8 rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all duration-300 hover:scale-105 active:scale-95"
						>
							<Link
								href="/about"
								className="flex items-center gap-3"
							>
								<span>
									{
										messages
											.hero
											.cta
									}
								</span>
								<motion.div
									className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
									whileHover={{
										x: 4,
									}}
									transition={{
										type: 'spring',
										stiffness: 400,
										damping: 17,
									}}
								>
									<ArrowRight className="h-5 w-5 text-white rtl:rotate-180" />
								</motion.div>
							</Link>
						</Button>

						{/* Modern Scroll Indicator - Inside CTA area */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{
								delay: 1.5,
							}}
							className="flex flex-col items-center gap-2 cursor-pointer group"
						>
							<motion.div
								animate={{
									y: [
										0,
										8,
										0,
									],
								}}
								transition={{
									duration: 2,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
								className="flex flex-col items-center gap-2"
							>
								<div className="relative w-5 h-8 rounded-full border-2 border-primary/40 dark:border-primary/60 bg-background/50 backdrop-blur-sm flex justify-center overflow-hidden">
									<motion.div
										animate={{
											y: [
												4,
												16,
												4,
											],
										}}
										transition={{
											duration: 2,
											repeat: Infinity,
											ease: 'easeInOut',
										}}
										className="absolute top-1.5 w-1.5 h-1.5 rounded-full bg-primary dark:bg-accent"
									/>
								</div>
								<motion.div
									animate={{
										opacity: [
											0.5,
											1,
											0.5,
										],
									}}
									transition={{
										duration: 2,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className="flex flex-col items-center gap-1"
								>
									<div className="w-1 h-1 rounded-full bg-primary/60 dark:bg-accent/60" />
									<div className="w-0.5 h-0.5 rounded-full bg-primary/40 dark:bg-accent/40" />
								</motion.div>
							</motion.div>
						</motion.div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
