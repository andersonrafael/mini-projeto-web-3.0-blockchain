import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';

export function MetamaskDebug() {
  const [debugInfo, setDebugInfo] = useState<{
    ethereumDetected: boolean;
    isMetaMask: boolean;
    accounts: string[];
    chainId: string;
    networkName: string;
    error: string | null;
  }>({
    ethereumDetected: false,
    isMetaMask: false,
    accounts: [],
    chainId: '',
    networkName: '',
    error: null,
  });

  const [showDebug, setShowDebug] = useState(false);

  const checkMetamask = async () => {
    try {
      const ethereum = (window as any).ethereum;

      if (!ethereum) {
        setDebugInfo(prev => ({
          ...prev,
          ethereumDetected: false,
          error: 'window.ethereum não foi detectado. MetaMask pode não estar instalado ou ativado.',
        }));
        return;
      }

      const isMetaMask = ethereum.isMetaMask === true;

      let accounts: string[] = [];
      let chainId = '';
      let networkName = '';

      try {
        accounts = (await ethereum.request({
          method: 'eth_accounts',
        })) as string[];

        chainId = (await ethereum.request({
          method: 'eth_chainId',
        })) as string;

        // Converter chainId para nome de rede
        const chainIdNum = parseInt(chainId, 16);
        const networks: { [key: number]: string } = {
          1: 'Ethereum Mainnet',
          11155111: 'Sepolia Testnet',
          137: 'Polygon',
          80001: 'Polygon Mumbai',
          42161: 'Arbitrum One',
          421614: 'Arbitrum Sepolia',
        };
        networkName = networks[chainIdNum] || `Chain ID: ${chainIdNum}`;
      } catch (err) {
        console.error('Erro ao obter informações:', err);
      }

      setDebugInfo({
        ethereumDetected: true,
        isMetaMask,
        accounts,
        chainId,
        networkName,
        error: null,
      });
    } catch (error) {
      setDebugInfo(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
      }));
    }
  };

  useEffect(() => {
    checkMetamask();
  }, []);

  if (!showDebug) {
    return (
      <Button
        onClick={() => setShowDebug(true)}
        variant="outline"
        size="sm"
        className="fixed bottom-20 right-6 gap-2"
      >
        <AlertCircle className="w-4 h-4" />
        Debug
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-20 right-6 bg-slate-800 border-slate-700 p-4 max-w-sm shadow-xl z-50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm">MetaMask Debug</h3>
        <Button
          onClick={() => setShowDebug(false)}
          variant="ghost"
          size="sm"
          className="text-xs"
        >
          Fechar
        </Button>
      </div>

      <div className="space-y-3 text-xs">
        {/* Ethereum Detected */}
        <div className="flex items-start gap-2">
          {debugInfo.ethereumDetected ? (
            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-medium text-white">window.ethereum</p>
            <p className="text-slate-400">
              {debugInfo.ethereumDetected ? '✅ Detectado' : '❌ Não detectado'}
            </p>
          </div>
        </div>

        {/* MetaMask Check */}
        {debugInfo.ethereumDetected && (
          <div className="flex items-start gap-2">
            {debugInfo.isMetaMask ? (
              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-white">MetaMask</p>
              <p className="text-slate-400">
                {debugInfo.isMetaMask ? '✅ Autêntico' : '⚠️ Pode não ser MetaMask'}
              </p>
            </div>
          </div>
        )}

        {/* Accounts */}
        {debugInfo.ethereumDetected && (
          <div className="flex items-start gap-2">
            {debugInfo.accounts.length > 0 ? (
              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-white">Contas Conectadas</p>
              {debugInfo.accounts.length > 0 ? (
                <div className="text-slate-400 space-y-1">
                  {debugInfo.accounts.map((acc, i) => (
                    <p key={i} className="font-mono text-xs">
                      {acc.slice(0, 6)}...{acc.slice(-4)}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">Nenhuma conta conectada</p>
              )}
            </div>
          </div>
        )}

        {/* Network */}
        {debugInfo.ethereumDetected && debugInfo.chainId && (
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Rede</p>
              <p className="text-slate-400">{debugInfo.networkName}</p>
              <p className="text-slate-500 font-mono text-xs">{debugInfo.chainId}</p>
            </div>
          </div>
        )}

        {/* Error */}
        {debugInfo.error && (
          <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded p-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-400">Erro</p>
              <p className="text-red-300 text-xs">{debugInfo.error}</p>
            </div>
          </div>
        )}
      </div>

      <Button
        onClick={checkMetamask}
        variant="outline"
        size="sm"
        className="w-full mt-4 gap-2"
      >
        <RefreshCw className="w-3 h-3" />
        Atualizar
      </Button>
    </Card>
  );
}
