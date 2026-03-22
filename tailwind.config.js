import tailwindcssAnimate from "tailwindcss-animate";
var config = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        container: {
            center: true,
            padding: '1rem',
            screens: {
                '2xl': '1440px'
            }
        },
        extend: {
            colors: {
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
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
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                game: {
                    bg: 'var(--game-bg)',
                    panel: 'var(--game-panel)',
                    panelAlt: 'var(--game-panel-alt)',
                    rail: 'var(--game-rail)',
                    line: 'var(--game-line)',
                    slot: 'var(--game-slot)',
                    slotMuted: 'var(--game-slot-muted)',
                    blue: 'var(--game-blue)',
                    gold: 'var(--game-gold)',
                    green: 'var(--game-green)',
                    red: 'var(--game-red)'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                glow: '0 0 0 1px rgba(46,144,250,0.18), 0 12px 24px rgba(0,0,0,0.35)',
                panel: '0 18px 50px rgba(0, 0, 0, 0.45)'
            },
            backgroundImage: {
                'game-grid': 'radial-gradient(circle at top, rgba(46,144,250,0.16), transparent 26%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0))'
            },
            keyframes: {
                shimmer: {
                    '0%': {
                        opacity: '0.8',
                        transform: 'translateX(-6px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateX(6px)'
                    }
                },
                'accordion-down': {
                    from: {
                        height: '0'
                    },
                    to: {
                        height: 'var(--radix-accordion-content-height)'
                    }
                },
                'accordion-up': {
                    from: {
                        height: 'var(--radix-accordion-content-height)'
                    },
                    to: {
                        height: '0'
                    }
                }
            },
            animation: {
                shimmer: 'shimmer 2.4s ease-in-out infinite alternate',
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [tailwindcssAnimate],
};
export default config;
