export const SITE = {
	name: 'Astro-Menu',
	domain: 'https://astro-menu.com',
	email: 'hello@astro-menu.com',
	tagline: 'The QR menu your customers can actually read',
	description:
		'Astro-Menu turns your food menu into a fast, photo-led QR menu you update from a dashboard in seconds. One flat price, no POS, no commission, no hardware.',
	signupUrl: 'https://app.astro-menu.com/register',
	loginUrl: 'https://app.astro-menu.com/login',
	locale: 'en_AE',
	/**
	 * The live Foamy Coffee Cafe menu shown throughout the site.
	 */
	demoMenuUrl:
		'https://menu.astro-menu.com/qr-menu/menu?businessProfileID=mbiRz8YmVGjOTvtknUOq&branchID=2EKctRFUaA06pGIvAT2D&tableID=upxdTRj5NaTRl68f6ly0',
	demoVenueUrl:
		'https://menu.astro-menu.com/qr-menu?businessProfileID=mbiRz8YmVGjOTvtknUOq&branchID=2EKctRFUaA06pGIvAT2D&tableID=upxdTRj5NaTRl68f6ly0',
	demoVenueName: 'Foamy Coffee Cafe'
} as const

// AED is the published rate. Round each USD billing amount once before computing savings.
const AED_PER_USD = 3.6725
const MONTHLY_AED = 49
const YEARLY_AED = 499
export const TRIAL_DAYS = 30
export const CURRENCIES = ['AED', 'USD'] as const
type Currency = (typeof CURRENCIES)[number]

function priceBook(currency: Currency) {
	const convert = (aed: number) =>
		currency === 'AED' ? aed : Number((aed / AED_PER_USD).toFixed(2))
	const money = (amount: number) => {
		const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
		return currency === 'AED' ? `${value} AED` : `$${value}`
	}
	const monthlyAmount = convert(MONTHLY_AED)
	const annualTotalAmount = convert(YEARLY_AED)
	const yearOfMonthly = monthlyAmount * 12
	const printRunsPerYear = 3
	const printCostPerRun = convert(550)

	return {
		currency,
		monthlyAmount,
		annualTotalAmount,
		monthly: money(monthlyAmount),
		annualTotal: money(annualTotalAmount),
		annualPerMonth: money(annualTotalAmount / 12),
		annualSaving: money(yearOfMonthly - annualTotalAmount),
		annualSavingPercent: Math.round((1 - annualTotalAmount / yearOfMonthly) * 100),
		zero: money(0),
		printRunsPerYear,
		printCostPerRun: money(printCostPerRun),
		printYear: money(printCostPerRun * printRunsPerYear),
		trialDays: TRIAL_DAYS
	}
}

export const PRICES = { AED: priceBook('AED'), USD: priceBook('USD') }
export const PRICE = PRICES.AED
export type PriceBook = ReturnType<typeof priceBook>
export type PriceField = {
	[K in keyof PriceBook]: PriceBook[K] extends string ? K : never
}[keyof PriceBook]

/** For trusted site copy passed to components that render HTML props. */
export function priceText(build: (price: PriceBook) => string): string {
	return CURRENCIES.map(
		(currency) => `<span data-currency-for="${currency}">${build(PRICES[currency])}</span>`
	).join('')
}

export const NAV = [
	{ title: 'Home', path: '/' },
	{ title: 'Features', path: '/features' },
	{ title: 'How it works', path: '/how-it-works' },
	{ title: 'Pricing', path: '/pricing' },
	{ title: 'Live demo', path: '/demo' },
	{ title: 'Blog', path: '/blog' }
] as const

export const FOOTER_NAV = [
	{
		heading: 'Product',
		links: [
			{ title: 'Features', path: '/features' },
			{ title: 'How it works', path: '/how-it-works' },
			{ title: 'Pricing', path: '/pricing' },
			{ title: 'See a live menu', path: '/demo' }
		]
	},
	{
		heading: 'Learn',
		links: [
			{ title: 'Blog', path: '/blog' },
			{ title: 'FAQ', path: '/faq' },
			{ title: 'Contact us', path: '/contact' }
		]
	},
	{
		heading: 'Legal',
		links: [
			{ title: 'Privacy policy', path: '/privacy' },
			{ title: 'Terms & conditions', path: '/terms' }
		]
	}
] as const

/**
 * Web3Forms access key for the /contact form. Get one free at
 * https://web3forms.com and paste it here. While this is the placeholder, the
 * contact page hides the form and leads with email instead, so a
 * visitor never fills in a form that quietly goes nowhere.
 */
export const CONTACT_FORM_KEY = 'REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY'
