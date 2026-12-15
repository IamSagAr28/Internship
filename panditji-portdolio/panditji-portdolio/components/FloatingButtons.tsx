/**
 * FloatingButtons
 * Fixed Call + WhatsApp buttons visible on every page.
 * SEO: plain <a> links (tel: / wa.me) — fully crawlable.
 * Animation: CSS-only gentle bounce, prefers-reduced-motion respected.
 */
export default function FloatingButtons() {
    const phone = "+919960278522";
    const waMsg = encodeURIComponent(
        "Namaste Pandit Ji, mujhe puja booking ke baare mein jaankari chahiye."
    );

    return (
        <>
            {/* ── Call Button — bottom left ── */}
            <a
                href={`tel:${phone}`}
                aria-label="Call Pandit Ayushacharya Tiwari"
                className="float-btn float-call"
            >
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="float-label">Phone Call</span>
                {/* Number tooltip — shown on hover via CSS */}
                <span className="float-number-tip" aria-hidden="true">{phone}</span>
            </a>

            {/* ── WhatsApp Button — bottom right ── */}
            <a
                href={`https://wa.me/${phone.replace("+", "")}?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Pandit Ayushacharya Tiwari on WhatsApp"
                className="float-btn float-wa"
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.556 4.121 1.527 5.855L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.306-1.557l-.38-.226-3.962 1.034 1.057-3.857-.248-.396A9.818 9.818 0 1112 21.818z" />
                </svg>
                <span className="float-label">WhatsApp</span>
            </a>

            <style>{`
                /* ── Base pill button ── */
                .float-btn {
                    position: fixed;
                    bottom: 28px;
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 13px 20px;
                    border-radius: 999px;
                    color: #fff;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 0.03em;
                    text-decoration: none;
                    white-space: nowrap;
                    box-shadow: 0 6px 24px rgba(0,0,0,0.20);
                    transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1),
                                box-shadow 0.2s ease;
                    /* continuous gentle bounce */
                    animation: floatBounce 2.2s ease-in-out infinite;
                }

                /* Stagger the two buttons so they don't bounce in sync */
                .float-call { animation-delay: 0s;    left: 20px; background: linear-gradient(135deg,#FF6B00,#e05500); }
                .float-wa   { animation-delay: 0.55s; right: 20px; background: linear-gradient(135deg,#25D366,#1aa54a); }

                .float-btn:hover,
                .float-btn:focus-visible {
                    animation: none;          /* pause bounce on hover */
                    transform: scale(1.08) translateY(-3px);
                    box-shadow: 0 12px 32px rgba(0,0,0,0.26);
                    outline: none;
                }

                /* Label text */
                .float-label {
                    font-family: inherit;
                    font-size: 13px;
                    font-weight: 700;
                    line-height: 1;
                }

                /* Smooth continuous float — 4 stops for sine feel */
                @keyframes floatBounce {
                    0%   { transform: translateY(0);    box-shadow: 0 6px 24px rgba(0,0,0,0.20); }
                    25%  { transform: translateY(-5px); box-shadow: 0 12px 28px rgba(0,0,0,0.16); }
                    50%  { transform: translateY(-8px); box-shadow: 0 16px 32px rgba(0,0,0,0.14); }
                    75%  { transform: translateY(-5px); box-shadow: 0 12px 28px rgba(0,0,0,0.16); }
                    100% { transform: translateY(0);    box-shadow: 0 6px 24px rgba(0,0,0,0.20); }
                }

                /* Phone number tooltip — appears above Call button on hover */
                .float-number-tip {
                    position: absolute;
                    bottom: calc(100% + 10px);
                    left: 50%;
                    transform: translateX(-50%) translateY(6px);
                    background: #1a1a1a;
                    color: #fff;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.04em;
                    padding: 5px 12px;
                    border-radius: 8px;
                    white-space: nowrap;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.18s ease, transform 0.18s ease;
                }
                /* Arrow */
                .float-number-tip::after {
                    content: "";
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    border: 5px solid transparent;
                    border-top-color: #1a1a1a;
                }
                /* Show on hover / focus */
                .float-call:hover .float-number-tip,
                .float-call:focus-visible .float-number-tip {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }

                /* Respect reduced-motion */
                @media (prefers-reduced-motion: reduce) {
                    .float-btn { animation: none; }
                }

                /* Mobile tweaks */
                @media (max-width: 480px) {
                    .float-btn      { padding: 11px 15px; font-size: 12px; bottom: 18px; gap: 6px; }
                    .float-call     { left: 12px; }
                    .float-wa       { right: 12px; }
                    .float-btn svg  { width: 19px; height: 19px; }
                }
            `}</style>
        </>
    );
}
