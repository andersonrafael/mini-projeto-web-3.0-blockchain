import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ExternalLink, HelpCircle } from 'lucide-react';

export function MetamaskHelp() {
  const [expanded, setExpanded] = useState(false);

  const steps = [
    {
      title: '1. Instalar MetaMask',
      content: 'Acesse https://metamask.io e clique em "Download". Selecione seu navegador (Chrome, Firefox, Safari, Edge).',
      link: 'https://metamask.io',
    },
    {
      title: '2. Criar Carteira',
      content: 'Clique no ícone da raposa 🦊, escolha "Criar Carteira" e defina uma senha forte. GUARDE A FRASE DE RECUPERAÇÃO!',
      link: null,
    },
    {
      title: '3. Selecionar Rede de Teste',
      content: 'Clique em "Ethereum Mainnet" no topo e selecione "Sepolia" (rede de teste gratuita).',
      link: null,
    },
    {
      title: '4. Obter Testnet ETH',
      content: 'Copie seu endereço e acesse https://sepoliafaucet.com para obter ETH de teste gratuitamente.',
      link: 'https://sepoliafaucet.com',
    },
    {
      title: '5. Conectar à Web3 Registry',
      content: 'Clique em "Conectar MetaMask" no canto superior direito e autorize a conexão.',
      link: null,
    },
    {
      title: '6. Registrar Dados',
      content: 'Preencha o formulário, clique em "Registrar na Blockchain" e confirme no MetaMask.',
      link: null,
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {expanded && (
        <Card className="bg-slate-800 border-slate-700 p-6 mb-4 max-w-md shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            Como Conectar MetaMask?
          </h3>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {steps.map((step, index) => (
              <div key={index} className="bg-slate-700 rounded-lg p-3 border border-slate-600">
                <p className="font-medium text-white text-sm mb-1">{step.title}</p>
                <p className="text-xs text-slate-300 mb-2">{step.content}</p>
                {step.link && (
                  <a
                    href={step.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition"
                  >
                    Abrir link <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <a
            href="/GUIA_METAMASK.md"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 text-center text-xs text-cyan-400 hover:text-cyan-300 transition"
          >
            Ver guia completo →
          </a>
        </Card>
      )}

      <Button
        onClick={() => setExpanded(!expanded)}
        className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-full shadow-lg"
        size="lg"
      >
        <HelpCircle className="w-5 h-5" />
        {expanded ? 'Fechar' : 'Ajuda'}
        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </Button>
    </div>
  );
}
