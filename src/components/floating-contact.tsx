import type { CSSProperties } from "react";
import { siteConfig } from "@/lib/site";

const wrapStyle: CSSProperties = {
  position: "fixed",
  right: 16,
  bottom: 16,
  zIndex: 40,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
};

const zaloStyle: CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 9999,
  background: "#0068ff",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "-0.02em",
  boxShadow: "0 6px 16px rgba(0,104,255,0.28)",
  boxSizing: "border-box",
  border: "2px solid #fff",
  animation: "cnx-float-bounce 1.1s ease-in-out infinite",
};

const phoneStyle: CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 9999,
  background: "#00a862",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 6px 16px rgba(0,168,98,0.28)",
  boxSizing: "border-box",
  border: "2px solid #fff",
  animation: "cnx-phone-ring 1.2s ease-in-out infinite",
};

export function FloatingContact() {
  return (
    <div style={wrapStyle}>
      <style>{`
        @keyframes cnx-float-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes cnx-phone-ring {
          0%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-12deg); }
          30% { transform: rotate(10deg); }
          40% { transform: rotate(-8deg); }
          50% { transform: rotate(6deg); }
          60% { transform: rotate(-4deg); }
          70% { transform: rotate(2deg); }
          80%, 100% { transform: rotate(0deg); }
        }
      `}</style>
      <a
        href={`https://zalo.me/${siteConfig.zalo}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat Zalo"
        style={zaloStyle}
      >
        Zalo
      </a>
      <a href={`tel:${siteConfig.hotline}`} aria-label={`Gọi hotline ${siteConfig.hotlineDisplay}`} style={phoneStyle}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path
            fill="#fff"
            d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2z"
          />
        </svg>
      </a>
    </div>
  );
}
