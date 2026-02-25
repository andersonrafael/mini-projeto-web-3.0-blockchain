import { useEffect, useState } from 'react';

export interface MetamaskState {
  isConnected: boolean;
  account: string | null;
  chainId: number | null;
  isLoading: boolean;
  error: string | null;
}

export function useMetamask() {
  const [state, setState] = useState<MetamaskState>({
    isConnected: false,
    account: null,
    chainId: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Aguardar um pouco para MetaMask se registrar no window
    const timer = setTimeout(() => {
      checkMetamaskInstalled();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const checkMetamaskInstalled = async () => {
    try {
      // Retry logic para detectar MetaMask
      let ethereum = window.ethereum;
      let retries = 0;
      const maxRetries = 5;

      while (!ethereum && retries < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 100));
        ethereum = window.ethereum;
        retries++;
      }

      if (!ethereum) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: 'MetaMask não está instalado. Certifique-se de que a extensão está instalada e ativada.',
        }));
        return;
      }

      const accounts = (await ethereum.request({
        method: 'eth_accounts',
      })) as string[];

      const chainId = (await ethereum.request({
        method: 'eth_chainId',
      })) as string;

      if (accounts.length > 0) {
        setState({
          isConnected: true,
          account: accounts[0],
          chainId: parseInt(chainId, 16),
          isLoading: false,
          error: null,
        });
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
        }));
      }

      ethereum.on('accountsChanged', handleAccountsChanged);
      ethereum.on('chainChanged', handleChainChanged);

      return () => {
        ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erro ao conectar',
      }));
    }
  };

  const handleAccountsChanged = (accounts: unknown) => {
    if (!Array.isArray(accounts)) return;
    if (accounts.length === 0) {
      setState(prev => ({
        ...prev,
        isConnected: false,
        account: null,
      }));
    } else {
      setState(prev => ({
        ...prev,
        isConnected: true,
        account: accounts[0],
      }));
    }
  };

  const handleChainChanged = (chainId: unknown) => {
    if (typeof chainId !== 'string') return;
    setState(prev => ({
      ...prev,
      chainId: parseInt(chainId, 16),
    }));
  };

  const connect = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      if (!window.ethereum) {
        throw new Error('MetaMask não está instalado');
      }

      const accounts = (await window.ethereum!.request({
        method: 'eth_requestAccounts',
      })) as string[];

      const chainId = (await window.ethereum!.request({
        method: 'eth_chainId',
      })) as string;

      setState({
        isConnected: true,
        account: accounts[0],
        chainId: parseInt(chainId, 16),
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erro ao conectar',
      }));
    }
  };

  const disconnect = () => {
    setState({
      isConnected: false,
      account: null,
      chainId: null,
      isLoading: false,
      error: null,
    });
  };

  return {
    ...state,
    connect,
    disconnect,
  };
}

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
    };
  }
}
