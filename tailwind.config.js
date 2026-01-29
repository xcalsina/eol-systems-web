const animate = require("tailwindcss-animate")

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        './pages/**/*.{js,ts,vue}',
        './components/**/*.{js,ts,vue}',
        './app.vue',
        './layouts/**/*.{js,ts,vue}',
        './plugins/**/*.{js,ts,vue}',
        './content/**/*.{md,yml,json,yaml,toml,csv}',
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                // Color principal corporativo
                primary: {
                    DEFAULT: '#0F172A',  // Slate 900 - azul oscuro técnico
                    50: '#F8FAFC',
                    100: '#F1F5F9',
                    200: '#E2E8F0',
                    300: '#CBD5E1',
                    400: '#94A3B8',
                    500: '#64748B',
                    600: '#475569',
                    700: '#334155',
                    800: '#1E293B',
                    900: '#0F172A',
                    foreground: '#F8FAFC',
                },
                // Color tecnológico
                secondary: {
                    DEFAULT: '#3B82F6',  // Blue 500 - confianza, tech
                    50: '#EFF6FF',
                    100: '#DBEAFE',
                    200: '#BFDBFE',
                    300: '#93C5FD',
                    400: '#60A5FA',
                    500: '#3B82F6',
                    600: '#2563EB',
                    700: '#1D4ED8',
                    800: '#1E40AF',
                    900: '#1E3A8A',
                    foreground: '#FFFFFF',
                },
                // Color éxito/sistemas activos
                accent: {
                    DEFAULT: '#10B981',  // Emerald 500 - éxito, activo
                    50: '#ECFDF5',
                    100: '#D1FAE5',
                    200: '#A7F3D0',
                    300: '#6EE7B7',
                    400: '#34D399',
                    500: '#10B981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065F46',
                    900: '#064E3B',
                    foreground: '#FFFFFF',
                },
                // Color alertas/notificaciones
                warning: {
                    DEFAULT: '#F59E0B',  // Amber 500 - alertas
                    50: '#FFFBEB',
                    100: '#FEF3C7',
                    200: '#FDE68A',
                    300: '#FCD34D',
                    400: '#FBBF24',
                    500: '#F59E0B',
                    600: '#D97706',
                    700: '#B45309',
                    800: '#92400E',
                    900: '#78350F',
                    foreground: '#FFFFFF',
                },
                // Colores neutrales
                muted: {
                    DEFAULT: '#F1F5F9',  // Slate 100
                    foreground: '#64748B',  // Slate 500
                },
                border: '#E2E8F0',  // Slate 200
                background: '#FFFFFF',
                foreground: '#0F172A', // Slate 900

                // Shadcn UI extra colors fallbacks
                input: '#E2E8F0', // Same as border
                ring: '#0F172A', // Same as primary
                popover: {
                    DEFAULT: '#FFFFFF',
                    foreground: '#0F172A',
                },
                card: {
                    DEFAULT: '#FFFFFF',
                    foreground: '#0F172A',
                },
                destructive: {
                    DEFAULT: '#ef4444', // Red 500
                    foreground: '#FFFFFF',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            keyframes: {
                "accordion-down": {
                    from: { height: 0 },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: 0 },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    },
    plugins: [animate],
}
