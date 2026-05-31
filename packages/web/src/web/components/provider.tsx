import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LangProvider } from "../lib/i18n";
import { AuthProvider } from "../lib/auth";
import { CartProvider } from "../lib/cart";
import { WishlistProvider } from "../lib/wishlist";
import { WheelProvider } from "../lib/wheel";
import { WheelModal } from "./wheel-modal";

interface ProviderProps {
  children: React.ReactNode;
}

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } },
});

export function Provider({ children }: ProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <WheelProvider>
                {children}
                <WheelModal />
              </WheelProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </LangProvider>
    </QueryClientProvider>
  );
}
