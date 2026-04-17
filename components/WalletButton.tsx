'use client';

import { useState, useEffect, useRef } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { truncateAddress } from '@/lib/wagmi';

export function WalletButton() {
  const { address, isConnected } = useAccount();
  const { connectors, connect, status, error } = useConnect();
  const { disconnect } = useDisconnect();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (isConnected && address) {
    return (
      <div ref={ref} className="relative">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="btn-outline !py-2 !px-4 text-sm"
        >
          <span className="live-dot !w-1.5 !h-1.5 !shadow-none" />
          {truncateAddress(address)}
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-2 w-56 apex-card !rounded-xl p-2 z-50">
            <div className="px-3 py-2 text-xs text-ink-muted border-b border-black/5 mb-1">
              Connected · Sepolia
            </div>
            <button
              onClick={() => {
                disconnect();
                setMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-black/5 text-alpine"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-racing !py-2 !px-4 text-sm">
        Connect Wallet
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="apex-card w-full max-w-sm p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-alpine">Connect Wallet</h3>
                <p className="text-xs text-ink-muted mt-1">
                  Sepolia testnet · demo only
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-ink-muted hover:text-alpine text-xl leading-none"
                aria-label="close"
              >
                ×
              </button>
            </div>
            <div className="space-y-2">
              {connectors.map((c) => (
                <button
                  key={c.uid}
                  onClick={() => {
                    connect({ connector: c });
                    setOpen(false);
                  }}
                  disabled={status === 'pending'}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-black/10 hover:border-racing hover:bg-black/[0.02] transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-alpine/5 flex items-center justify-center text-base">
                    {c.name.toLowerCase().includes('wallet') ? '🔗' : '🦊'}
                  </div>
                  <div>
                    <div className="font-medium text-alpine text-sm">{c.name}</div>
                    <div className="text-xs text-ink-muted">
                      {c.name.toLowerCase().includes('walletconnect')
                        ? 'Mobile + QR'
                        : 'Browser extension'}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {error && (
              <p className="text-xs text-bwt-dark mt-3">{error.message}</p>
            )}
            <p className="text-[11px] text-ink-muted mt-4 leading-relaxed">
              By connecting, you confirm you understand APEX is a testnet
              prototype. Apex Points have no monetary value.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
