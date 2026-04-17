import { http, createConfig } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

const wcProjectId =
  process.env.NEXT_PUBLIC_WC_PROJECT_ID ?? 'apex-demo-placeholder';

export const wagmiConfig = createConfig({
  chains: [sepolia],
  connectors: [
    injected({ shimDisconnect: true }),
    walletConnect({
      projectId: wcProjectId,
      metadata: {
        name: 'APEX',
        description: 'Get in early. Stay ahead.',
        url: 'https://apex.example',
        icons: [],
      },
      showQrModal: true,
    }),
  ],
  transports: {
    [sepolia.id]: http(),
  },
  ssr: true,
});

export function truncateAddress(addr?: string | null): string {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}
