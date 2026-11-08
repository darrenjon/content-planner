import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type RenderOptions, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { theme } from '@/theme';

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // retryDelay applies to queries that set their own retry rule; without it they
      // would idle on React Query's real-time backoff.
      queries: { retry: false, retryDelay: 0 },
      mutations: { retry: false, retryDelay: 0 },
    },
  });
}

// env="test" skips transition styles but useTransition still schedules rAF status updates
// outside act(); reduced motion (matched in setup.ts) makes them synchronous.
const testTheme = { ...theme, respectReducedMotion: true };

export function TestProviders({
  children,
  queryClient,
}: {
  children: ReactNode;
  queryClient: QueryClient;
}) {
  return (
    <MantineProvider theme={testTheme} env="test">
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MantineProvider>
  );
}

export function renderWithProviders(ui: ReactNode, options?: Omit<RenderOptions, 'wrapper'>) {
  const queryClient = createTestQueryClient();
  const user = userEvent.setup();
  const view = render(ui, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <TestProviders queryClient={queryClient}>{children}</TestProviders>
    ),
    ...options,
  });
  return { user, queryClient, ...view };
}

// Single import point for tests (RTL setup convention).
export * from '@testing-library/react';
export { userEvent };

// For helpers that take the `user` returned by renderWithProviders.
export type UserEvent = ReturnType<typeof userEvent.setup>;
