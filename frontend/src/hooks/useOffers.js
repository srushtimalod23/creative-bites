import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function useOffers() {
  const navigate = useNavigate();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      setCopiedCode(null);
    }
  };

  const handleClaimOffer = () => {
    navigate("/", { state: { scrollTo: "#menu" } });
  };

  return {
    copiedCode,
    handleCopyCode,
    handleClaimOffer,
  };
}

