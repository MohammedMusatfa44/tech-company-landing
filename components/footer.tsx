'use client';

import { useLocale } from '@/components/locale-provider';
import Link from 'next/link';
import Image from 'next/image';
import logoImage from '@/app/logo.png';

export function Footer() {
	const { messages } = useLocale();

	return (
		<footer className="border-t border-border bg-background">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
					<div className="col-span-1 md:col-span-2">
						<div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
							<div className="relative w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 2xl:w-24 2xl:h-24">
								<Image
									src={
										logoImage
									}
									alt="Logo"
									width={
										96
									}
									height={
										96
									}
									className="w-full h-full object-contain brightness-50 invert [filter:drop-shadow(6px_3px_2px_#183fb8)] dark:brightness-100 dark:invert-0 dark:[filter:none] transition-all duration-300"
									sizes="(max-width: 320px) 32px, (max-width: 640px) 36px, (max-width: 768px) 40px, (max-width: 1024px) 48px, (max-width: 1280px) 64px, (max-width: 1536px) 80px, 96px"
								/>
							</div>
						</div>
						<p className="text-muted-foreground text-sm max-w-md">
							{
								messages.about
									.description
							}
						</p>
					</div>
					<div>
						<h3 className="font-semibold mb-4">
							{
								messages.footer
									.quickLinks
							}
						</h3>
						<ul className="space-y-2 text-sm">
							<li>
								<Link
									href="/about"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									{
										messages
											.nav
											.about
									}
								</Link>
							</li>
							<li>
								<Link
									href="/services"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									{
										messages
											.nav
											.services
									}
								</Link>
							</li>
							<li>
								<Link
									href="/team"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									{
										messages
											.nav
											.team
									}
								</Link>
							</li>
						</ul>
					</div>
					<div>
						<h3 className="font-semibold mb-4">
							{
								messages.footer
									.contact
							}
						</h3>
						<ul className="space-y-2 text-sm text-muted-foreground">
							<li>
								Email:
								info@techco.com
							</li>
							<li>
								Phone: +1 (555)
								123-4567
							</li>
						</ul>
					</div>
				</div>
				<div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
					<p>{messages.footer.copyright}</p>
				</div>
			</div>
		</footer>
	);
}
