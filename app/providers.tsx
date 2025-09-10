'use client';

import {ChakraProvider} from '@chakra-ui/react';
import {theme} from '@/themes';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import { APIProvider } from '@vis.gl/react-google-maps';
import { CustomerContextProvider } from './context';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {retry: 1, refetchOnWindowFocus: false},
    mutations: {retry: 0},
  },
});

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider theme={theme}>
          <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
            <CustomerContextProvider>{children}</CustomerContextProvider>
          </APIProvider>
      </ChakraProvider>
    </QueryClientProvider>
  );
}
