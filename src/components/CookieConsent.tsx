"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie_consent_v1";

interface ConsentState {
  necessary: boolean;
  performance: boolean;
  functional: boolean;
  targeting: boolean;
  timestamp?: string;
}

const COOKIE_CATEGORIES = [
  {
    key: "necessary" as const,
    name: "Strictly Necessary Cookies",
    description:
      "These cookies are essential for the website to function properly and cannot be disabled in our systems. They are typically set in response to actions you take that amount to a request for services, such as setting your privacy preferences, logging in, or completing forms. You can set your browser to block or alert you about these cookies, but some parts of the site may not function correctly. These cookies do not store personally identifiable information.",
    locked: true,
  },
  {
    key: "performance" as const,
    name: "Performance Cookies",
    description:
      "These cookies help us understand how visitors interact with our website by collecting information about traffic sources, page visits, and user activity. This data helps us improve how our website performs. The information collected is aggregated and anonymous. If you do not allow these cookies, we will not be able to monitor site performance as effectively.",
    locked: false,
  },
  {
    key: "functional" as const,
    name: "Functional Cookies",
    description:
      "These cookies allow the website to provide enhanced features and personalized functionality. They may be set by us or by third-party service providers whose tools or services we have added to our website. If you choose not to allow these cookies, some or all of these features may not function properly.",
    locked: false,
  },
  {
    key: "targeting" as const,
    name: "Targeting Cookies",
    description:
      "These cookies may be set through our website by our advertising partners. They may be used by those companies to build a profile of your interests and display relevant ads on other websites. They do not directly store personal information but are based on uniquely identifying your browser and internet device. If you do not allow these cookies, you may see less personalized advertising.",
    locked: false,
  },
];

function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${STORAGE_KEY}=`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")));
  } catch {
    return null;
  }
}

function saveConsent(data: ConsentState) {
  const payload = { ...data, timestamp: new Date().toISOString() };
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `${STORAGE_KEY}=${encodeURIComponent(
    JSON.stringify(payload)
  )}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [prefs, setPrefs] = useState<ConsentState>({
    necessary: true,
    performance: true,
    functional: true,
    targeting: true,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = readConsent();
      if (!saved) {
        setShowBanner(true);
      } else {
        setPrefs({
          necessary: true,
          performance: saved.performance !== false,
          functional: saved.functional !== false,
          targeting: saved.targeting !== false,
        });
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      performance: true,
      functional: true,
      targeting: true,
    });
    setShowBanner(false);
    setShowModal(false);
    triggerToast("✔ All cookies accepted!");
  };

  const handleConfirmChoices = () => {
    saveConsent(prefs);
    setShowModal(false);
    setShowBanner(false);

    const chosen: string[] = [];
    if (prefs.performance) chosen.push("Performance");
    if (prefs.functional) chosen.push("Functional");
    if (prefs.targeting) chosen.push("Targeting");

    triggerToast(
      chosen.length
        ? `✔ Saved: ${chosen.join(", ")} + Necessary`
        : "✔ Only Necessary Cookies enabled"
    );
  };

  return (
    <>
      {showBanner && (
        <div id="cookie-banner">
          <p>
            We use cookies to personalize content and ads, provide social media
            features, and analyze our traffic. We may also share information
            about your use of our site with our social media, advertising, and
            analytics partners. For more information, please review our{" "}
            <a href="https://pinnaclearc.com/cookies-policy">Cookie Policy</a>
          </p>
          <div className="cc-banner-buttons">
            <button
              type="button"
              className="cc-btn-choose"
              onClick={() => setShowModal(true)}
            >
              Choose Cookies
            </button>
            <button
              type="button"
              className="cc-btn-accept-all"
              onClick={handleAcceptAll}
            >
              Accept All Cookies
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <>
          <div id="cc-overlay" onClick={() => setShowModal(false)} />
          <div id="cc-modal" role="dialog" aria-modal="true">
            <div className="cc-modal-header">
              <div className="cc-modal-logo">
                <span>
                  Pinnacle<span className="logo-teal"> Arc</span>
                </span>
                <span className="cc-modal-tagline">
                  AI-Powered Technology for Smarter Business Operations
                </span>
              </div>
              <button
                type="button"
                className="cc-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="cc-modal-body">
              <h2>Privacy Preference Centre for cookies</h2>
              <p className="cc-intro-text">
                When you visit a website, it may store or retrieve information
                on your browser, usually in the form of cookies. This
                information may relate to you, your preferences, or your device
                and is primarily used to ensure the website functions as
                expected. While this information does not usually directly
                identify you, it can help provide a more personalized browsing
                experience.
              </p>
              <p className="cc-intro-text">
                Because we respect your privacy, you can choose to allow or
                manage certain types of cookies. Select the different category
                headings below to learn more and adjust your preferences. Please
                note that disabling some types of cookies may affect your
                experience on the site and limit some of the services we are
                able to provide.
              </p>
              <a
                href="https://pinnaclearc.com/cookies-policy"
                className="cc-policy-link"
              >
                Cookie Policy
              </a>
              <p className="cc-manage-title">Manage Consent Preferences</p>

              {COOKIE_CATEGORIES.map((cat) => {
                const isOpen = openKey === cat.key;
                return (
                  <div
                    key={cat.key}
                    className={`cc-item ${isOpen ? "open" : ""}`}
                  >
                    <div
                      className="cc-item-header"
                      onClick={() => setOpenKey(isOpen ? null : cat.key)}
                    >
                      <div className="cc-item-left">
                        <span className="cc-expand-icon">+</span>
                        <span className="cc-item-name">{cat.name}</span>
                      </div>
                      {cat.locked ? (
                        <span className="cc-always-active">Always Active</span>
                      ) : (
                        <label
                          className="cc-toggle"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={prefs[cat.key]}
                            onChange={(e) =>
                              setPrefs((prev) => ({
                                ...prev,
                                [cat.key]: e.target.checked,
                              }))
                            }
                          />
                          <span className="cc-toggle-slider" />
                        </label>
                      )}
                    </div>
                    <div className="cc-item-body">
                      <p>{cat.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cc-modal-footer">
              <button
                type="button"
                className="cc-btn-confirm"
                onClick={handleConfirmChoices}
              >
                Confirm My Choices
              </button>
            </div>
          </div>
        </>
      )}

      <div id="cc-toast" className={toastMsg ? "show" : ""}>
        <span>{toastMsg}</span>
      </div>
    </>
  );
}
