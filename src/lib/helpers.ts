import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

export const priceLabel = (price: number | null) => (price === null ? "Ask on Discord" : formatINR(price));

/** Navigate to a section on the home page from anywhere. */
export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();
  return useCallback(
    (id: string) => {
      if (location.pathname === "/") {
        if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate(`/?s=${id}`);
      }
    },
    [location.pathname, navigate]
  );
}

/** Strip anything that isn't a reasonable username / text character (basic input hygiene). */
export const sanitize = (s: string, max = 64) => s.replace(/[<>"'`\\]/g, "").trim().slice(0, max);
