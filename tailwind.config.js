/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ['class'],
	content: [
		'./index.html',
		'./src/**/*.{js,ts,jsx,tsx}',
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}'
	],
	theme: {
		extend: {
			fontFamily: {
				default: [
					'var(--default-font)',
					'sans-serif',
				]
			},
			backgroundImage: {
				'auth-bg': "url('/patient/images/login_bg.png')",
			},
			screens: {
				sm: '576px',
				md: '768px',
				lg: '1200px',
				xl: '1600px'
			},
			backgroundColor: {
				'search-toolbar': '#252526'
			},
			boxShadow: {
				'search-shadow': 'inset 0px 2px 3px #00000029, 0px 0px 2px #FFFFFF14',
				thead: 'inset 0px 3px 6px rgba(0, 0, 0, 0.16), 0px 3px 6px rgba(0, 0, 0, 0.16)'
			},


			keyframes: {
				shake: {
					'0%, 100%': {
						transform: 'translateX(0)'
					},
					'20%': {
						transform: 'translateX(-4px)'
					},
					'40%': {
						transform: 'translateX(4px)'
					},
					'60%': {
						transform: 'translateX(-4px)'
					},
					'80%': {
						transform: 'translateX(4px)'
					}
				},
				'bounce-chat-notify': {
					'0%': { transform: 'translateY(0)' },
					'10%': { transform: 'translateY(-15%)' },
					'20%': { transform: 'translateY(0)' },
					'30%': { transform: 'translateY(-10%)' },
					'40%': { transform: 'translateY(0)' },
					'100%': { transform: 'translateY(0)' }
				}
			},
			animation: {
				'bounce-chat-notify': 'bounce-chat-notify 3.5s ease infinite',
				shake: 'shake 0.4s ease-in-out infinite'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			width: {
				'5.25': '84px'
			},
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				animation: {
					spin: 'spin 1s linear infinite'
				},
				keyframes: {
					spin: {
						from: {
							transform: 'rotate(0deg)'
						},
						to: {
							transform: 'rotate(360deg)'
						}
					}
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				theadBackground: {
					DEFAULT: 'transparent',
					dark: '#ffffff1a'
				},
				theadBorder: '#ffffff0a',
				theadShadow: 'rgba(0, 0, 0, 0.16)'
			},
			boxShadow: {
				thead: 'inset 0px 3px 6px rgba(0, 0, 0, 0.16), 0px 3px 6px rgba(0, 0, 0, 0.16)'
			}
		}
	},
	plugins: [
		require('tailwindcss-animate'),
		function ({ addUtilities }) {
			addUtilities({
				'.scrollbar-stable': {
					scrollbarGutter: 'stable'
				}
			});
		},

	]
};
