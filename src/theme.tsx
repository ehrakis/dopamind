import { useMemo, type ReactNode } from 'react'
import {
  createTheme,
  ThemeProvider,
  useMediaQuery,
} from '@mui/material'

/**
 * Minimal MUI theme that mirrors the app's hand-rolled CSS variables so the
 * few MUI components we use (Select, LinearProgress) blend into the existing
 * light/dark theme instead of looking like stock Material.
 */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  const theme = useMemo(
    () =>
      createTheme({
        palette: prefersDark
          ? {
              mode: 'dark',
              primary: { main: '#c084fc' },
              error: { main: '#ff6369' },
              background: { paper: '#1c1d24', default: '#16171d' },
              text: { primary: '#f3f4f6', secondary: '#9ca3af' },
              divider: '#2e303a',
            }
          : {
              mode: 'light',
              primary: { main: '#aa3bff' },
              error: { main: '#e5484d' },
              background: { paper: '#ffffff', default: '#f7f7f8' },
              text: { primary: '#1f2028', secondary: '#6b6375' },
              divider: '#e5e4e7',
            },
        shape: { borderRadius: 12 },
        typography: {
          fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
        },
      }),
    [prefersDark],
  )

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
