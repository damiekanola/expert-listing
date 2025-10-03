'use client';

import {ChakraProvider} from '@chakra-ui/react';
import {theme} from '@/themes';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import { APIProvider } from '@vis.gl/react-google-maps';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { UserProvider } from './context';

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
          <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
            <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}>
              <UserProvider>
                {children}
              </UserProvider>
            </APIProvider>
          </GoogleOAuthProvider>
        </ChakraProvider>
      </QueryClientProvider>
  );
}
