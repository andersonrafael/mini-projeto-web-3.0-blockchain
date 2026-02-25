export function isValidEthereumAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

export function isValidTransactionHash(hash: string): boolean {
  return /^0x[a-fA-F0-9]{64}$/.test(hash);
}

export function normalizeAddress(address: string): string {
  if (!isValidEthereumAddress(address)) {
    throw new Error(`Invalid address: ${address}`);
  }
  return address.toLowerCase();
}

export function getExplorerUrl(
  network: string,
  type: 'tx' | 'address' | 'contract',
  value: string
): string {
  const explorers: Record<string, string> = {
    'ethereum': 'https://etherscan.io',
    'sepolia': 'https://sepolia.etherscan.io',
    'goerli': 'https://goerli.etherscan.io',
    'polygon': 'https://polygonscan.com',
    'mumbai': 'https://mumbai.polygonscan.com',
  };

  const baseUrl = explorers[network.toLowerCase()] || explorers['sepolia'];
  const pathMap = {
    'tx': 'tx',
    'address': 'address',
    'contract': 'address',
  };

  return `${baseUrl}/${pathMap[type]}/${value}`;
}

export interface NetworkInfo {
  name: string;
  chainId: number;
  rpcUrl: string;
  explorerUrl: string;
  nativeCurrency: string;
  isTestnet: boolean;
}

export const SUPPORTED_NETWORKS: Record<string, NetworkInfo> = {
  'ethereum': {
    name: 'Ethereum Mainnet',
    chainId: 1,
    rpcUrl: 'https://eth.rpc.blxrbdn.com',
    explorerUrl: 'https://etherscan.io',
    nativeCurrency: 'ETH',
    isTestnet: false,
  },
  'sepolia': {
    name: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: 'https://rpc.sepolia.org',
    explorerUrl: 'https://sepolia.etherscan.io',
    nativeCurrency: 'ETH',
    isTestnet: true,
  },
  'polygon': {
    name: 'Polygon Mainnet',
    chainId: 137,
    rpcUrl: 'https://polygon-rpc.com',
    explorerUrl: 'https://polygonscan.com',
    nativeCurrency: 'MATIC',
    isTestnet: false,
  },
  'mumbai': {
    name: 'Mumbai Testnet',
    chainId: 80001,
    rpcUrl: 'https://rpc-mumbai.maticvigil.com',
    explorerUrl: 'https://mumbai.polygonscan.com',
    nativeCurrency: 'MATIC',
    isTestnet: true,
  },
};

export function getNetworkInfo(networkName: string): NetworkInfo | undefined {
  return SUPPORTED_NETWORKS[networkName.toLowerCase()];
}

export function formatAddress(address: string): string {
  if (!isValidEthereumAddress(address)) {
    return address;
  }
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatNumber(num: number, decimals: number = 2): string {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function generateTransactionId(): string {
  return `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
