import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";
import { CartProvider } from "@/context/CartContext";
import { ServerStatusProvider } from "@/context/ServerStatusContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BottomBar } from "@/components/layout/BottomBar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Home } from "@/pages/Home";
import { StorePage } from "@/pages/StorePage";
import { ProductPage } from "@/pages/ProductPage";
import { CartPage } from "@/pages/CartPage";
import { ConfirmationPage } from "@/pages/ConfirmationPage";
import { NotFound } from "@/pages/NotFound";
import { OrderLookupPage } from "@/pages/OrderLookupPage";
import { PromoPopup } from "@/components/store/PromoPopup";

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (pathname === "/" && search.includes("s=")) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ServerStatusProvider>
          <CartProvider>
            <HashRouter>
              <LoadingScreen />
              <ScrollToTop />
              <button
                onClick={() => document.getElementById("main")?.focus()}
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-black"
              >
                Skip to content
              </button>
              <Navbar />
              <main id="main" tabIndex={-1} className="min-h-screen outline-none">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/store" element={<StorePage />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/order/:id" element={<ConfirmationPage />} />
                  <Route path="/order-lookup" element={<OrderLookupPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
              <BottomBar />
              <PromoPopup />
            </HashRouter>
          </CartProvider>
        </ServerStatusProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
