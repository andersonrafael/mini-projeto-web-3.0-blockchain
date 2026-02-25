import { useMetamask } from '@/hooks/useMetamask';
import { Button } from '@/components/ui/button';
import { Loader2, Wallet, LogOut } from 'lucide-react';

export function Web3Connect() {
  const { isConnected, account, isLoading, error, connect, disconnect } = useMetamask();

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm text-muted-foreground">Conectando...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-sm text-red-500">
        {error}
      </div>
    );
  }

  if (isConnected && account) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium text-green-900">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={disconnect}
          className="gap-2"
        >
          <LogOut className="w-4 h-4" />
          Desconectar
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={connect}
      className="gap-2"
    >
      <Wallet className="w-4 h-4" />
      Conectar MetaMask
    </Button>
  );
}
