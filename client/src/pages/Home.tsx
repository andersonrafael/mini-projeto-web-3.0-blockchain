import { useState } from 'react';
import { useMetamask } from '@/hooks/useMetamask';
import { Web3Connect } from '@/components/Web3Connect';
import { MetamaskHelp } from '@/components/MetamaskHelp';
import { MetamaskDebug } from '@/components/MetamaskDebug';
import { CaptureAndExport } from '@/components/CaptureAndExport';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Send, Copy, ExternalLink, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const { isConnected, account } = useMetamask();
  const [dataInput, setDataInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [contractAddress] = useState('0x1234567890123456789012345678901234567890');

  const handleRegisterData = async () => {
    if (!dataInput.trim()) {
      toast.error('Por favor, insira dados para registrar');
      return;
    }

    if (!isConnected) {
      toast.error('Conecte sua carteira MetaMask primeiro');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulação de envio de transação
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newTx = {
        id: Math.random().toString(36).substr(2, 9),
        hash: '0x' + Math.random().toString(16).substr(2, 64),
        data: dataInput,
        timestamp: new Date().toLocaleString('pt-BR'),
        status: 'success',
      };

      setTransactions([newTx, ...transactions]);
      setDataInput('');
      toast.success('Dados registrados com sucesso na blockchain!');
    } catch (error) {
      toast.error('Erro ao registrar dados');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copiado para a área de transferência');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Help Button */}
      <MetamaskHelp />
      <MetamaskDebug />

      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">W3</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Web3 Registry</h1>
              <p className="text-xs text-slate-400">Registro Educacional em Blockchain</p>
            </div>
          </div>
          <Web3Connect />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Registration Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-8 border border-slate-700/50">
              <h2 className="text-3xl font-bold text-white mb-2">
                Registre Dados na Blockchain
              </h2>
              <p className="text-slate-300 mb-6">
                Aprenda como funciona a descentralização registrando dados permanentemente em uma rede blockchain.
              </p>

              {!isConnected ? (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 text-blue-200">
                  Conecte sua carteira MetaMask para começar
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Dados para Registrar
                    </label>
                    <Input
                      placeholder="Ex: Produto enviado, Certificado emitido, etc..."
                      value={dataInput}
                      onChange={(e) => setDataInput(e.target.value)}
                      disabled={isSubmitting}
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                      maxLength={256}
                    />
                    <p className="text-xs text-slate-400 mt-1">
                      {dataInput.length}/256 caracteres
                    </p>
                  </div>

                  <Button
                    onClick={handleRegisterData}
                    disabled={isSubmitting || !dataInput.trim()}
                    className="w-full gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Registrando...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Registrar na Blockchain
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>

            {/* Instructions */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Passo a Passo
              </h3>
              <div className="space-y-3">
                {[
                  { step: 1, title: 'Conecte MetaMask', desc: 'Clique em "Conectar MetaMask" acima' },
                  { step: 2, title: 'Selecione Testnet', desc: 'Use Sepolia ou outra rede de teste' },
                  { step: 3, title: 'Registre Dados', desc: 'Preencha o formulário e envie' },
                  { step: 4, title: 'Confirme Transação', desc: 'Aprove na carteira MetaMask' },
                  { step: 5, title: 'Visualize', desc: 'Veja a transação no explorer' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Info & Transactions */}
          <div className="space-y-6">
            {/* Contract Info */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Endereço do Contrato
              </h3>
              <div className="space-y-3">
                <div className="bg-slate-700 rounded-lg p-3 flex items-center justify-between group cursor-pointer hover:bg-slate-600 transition">
                  <code className="text-xs text-cyan-400 font-mono break-all">
                    {contractAddress}
                  </code>
                  <Copy
                    className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition flex-shrink-0"
                    onClick={() => copyToClipboard(contractAddress)}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 border-slate-600 text-slate-200 hover:bg-slate-700"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver no Explorer
                </Button>
              </div>
            </Card>

            {/* Capture and Export */}
            <CaptureAndExport
              contractAddress={contractAddress}
              transactionHash={transactions[0]?.hash}
              networkName="Sepolia Testnet"
              dataRegistered={transactions[0]?.data || 'Nenhum dado registrado'}
            />

            {/* Recent Transactions */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Transações Recentes
              </h3>
              {transactions.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">
                  Nenhuma transação ainda
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="bg-slate-700 rounded-lg p-3 border border-slate-600 hover:border-cyan-500/50 transition"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <code className="text-xs text-cyan-400 font-mono truncate">
                            {tx.hash.slice(0, 10)}...
                          </code>
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0">
                          {tx.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 truncate">
                        {tx.data}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Stats */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-400">Total de Registros</p>
                  <p className="text-2xl font-bold text-white">
                    {transactions.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Status da Rede</p>
                  <p className="text-sm text-green-400 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Operacional
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
