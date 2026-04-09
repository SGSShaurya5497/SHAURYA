/**
 * Tessella Widget — apps/widget/src/index.ts
 * Bundled with esbuild → dist/widget.js (IIFE, minified)
 * Zero runtime dependencies.
 */

const API_URL = "https://api.tessella.ai";
const APP_URL = "https://app.tessella.ai";

class TessellaWidget extends HTMLElement {
  private shadow: ShadowRoot;
  private apiKey: string = "";
  private brandId: string = "";

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    // 1. Read data attributes from the <script> tag that loaded us
    const script =
      document.currentScript as HTMLScriptElement | null ??
      document.querySelector<HTMLScriptElement>(
        `script[data-api-key][data-brand-id]`
      );

    this.apiKey = script?.getAttribute("data-api-key") ?? "";
    this.brandId = script?.getAttribute("data-brand-id") ?? "";

    if (!this.apiKey || !this.brandId) {
      console.error("[Tessella] Missing data-api-key or data-brand-id on <script> tag.");
      return;
    }

    // 2. Validate the API key
    const valid = await this.validateKey();
    if (!valid) return;

    // 3. Inject the floating button into the shadow root
    this.render();
  }

  private async validateKey(): Promise<boolean> {
    try {
      const res = await fetch(`${API_URL}/api/auth/validate-key`, {
        method: "HEAD",
        headers: { Authorization: `Bearer ${this.apiKey}` },
      });
      if (!res.ok) {
        console.error(
          `[Tessella] API key is invalid or inactive (HTTP ${res.status}). Widget not loaded.`
        );
        return false;
      }
      return true;
    } catch (err) {
      console.error("[Tessella] Could not reach the Tessella API:", err);
      return false;
    }
  }

  private trackOpen() {
    // Fire-and-forget — never block the UI
    fetch(`${API_URL}/api/brands/widget-event`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        brandId: this.brandId,
        event: "open",
        timestamp: new Date().toISOString(),
      }),
    }).catch(() => void 0);
  }

  private render() {
    const styles = /* css */ `
      :host {
        all: initial;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      /* ---------- Floating button ---------- */
      #tsl-btn {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 999998;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        background: #1a1a1a;
        color: #c9a96e;
        font-size: 14px;
        font-weight: 600;
        font-family: inherit;
        border: 1.5px solid rgba(201, 169, 110, 0.35);
        border-radius: 24px;
        box-shadow:
          0 4px 24px rgba(0, 0, 0, 0.45),
          0 0 0 1px rgba(201, 169, 110, 0.08) inset;
        cursor: pointer;
        transition:
          transform 0.15s ease,
          box-shadow 0.15s ease,
          background 0.15s ease;
        white-space: nowrap;
        letter-spacing: 0.02em;
      }
      #tsl-btn:hover {
        transform: translateY(-2px);
        background: #222;
        box-shadow:
          0 8px 32px rgba(0, 0, 0, 0.55),
          0 0 0 1px rgba(201, 169, 110, 0.15) inset;
      }
      #tsl-btn:active {
        transform: translateY(0);
      }

      /* ---------- Overlay ---------- */
      #tsl-overlay {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 999999;
        background: rgba(0, 0, 0, 0.72);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        align-items: center;
        justify-content: center;
      }
      #tsl-overlay.open {
        display: flex;
      }

      /* ---------- Modal shell ---------- */
      #tsl-modal {
        position: relative;
        width: 90vw;
        height: 90vh;
        background: #fff;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
        animation: tsl-pop 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      @keyframes tsl-pop {
        from { opacity: 0; transform: scale(0.92); }
        to   { opacity: 1; transform: scale(1); }
      }

      /* ---------- Close button ---------- */
      #tsl-close {
        position: absolute;
        top: 12px;
        right: 14px;
        z-index: 1;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        font-size: 18px;
        line-height: 1;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.15s ease;
        font-family: inherit;
      }
      #tsl-close:hover {
        background: rgba(0, 0, 0, 0.85);
      }

      /* ---------- Iframe ---------- */
      #tsl-iframe {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
      }
    `;

    const iframeSrc =
      `${APP_URL}/widget-embed` +
      `?brandId=${encodeURIComponent(this.brandId)}` +
      `&apiKey=${encodeURIComponent(this.apiKey)}`;

    this.shadow.innerHTML = /* html */ `
      <style>${styles}</style>

      <button id="tsl-btn" part="button" aria-label="Open Tessella room visualizer">
        <span aria-hidden="true">✦</span>
        Visualize in your room
      </button>

      <div id="tsl-overlay" role="dialog" aria-modal="true" aria-label="Tessella Room Visualizer">
        <div id="tsl-modal">
          <button id="tsl-close" aria-label="Close visualizer">×</button>
          <iframe
            id="tsl-iframe"
            src=""
            data-src="${iframeSrc}"
            allow="camera; microphone"
            loading="lazy"
            title="Tessella Room Visualizer"
          ></iframe>
        </div>
      </div>
    `;

    const btn = this.shadow.getElementById("tsl-btn")!;
    const overlay = this.shadow.getElementById("tsl-overlay")!;
    const closeBtn = this.shadow.getElementById("tsl-close")!;
    const iframe = this.shadow.getElementById("tsl-iframe") as HTMLIFrameElement;

    const openModal = () => {
      // Lazy-load iframe src on first open
      if (!iframe.src || iframe.src === window.location.href) {
        iframe.src = iframe.dataset.src ?? "";
      }
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      this.trackOpen();
    };

    const closeModal = () => {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    };

    btn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    // Close on overlay backdrop click
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) {
        closeModal();
      }
    });
  }
}

// ── Auto-inject: define the custom element and add it to <body> ───────────────
(function bootstrap() {
  if (customElements.get("tessella-widget")) return;
  customElements.define("tessella-widget", TessellaWidget);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }

  function inject() {
    if (!document.body) return;
    const el = document.createElement("tessella-widget");
    document.body.appendChild(el);
  }
})();
