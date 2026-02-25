import { useState } from 'react';
import { useScreenCapture } from '@/hooks/useScreenCapture';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface CaptureAndExportProps {
  contractAddress: string;
  transactionHash?: string;
  networkName: string;
  dataRegistered: string;
}

export function CaptureAndExport({
  contractAddress,
  transactionHash,
  networkName,
  dataRegistered,
}: CaptureAndExportProps) {
  const { captureScreenshot, generateReport } = useScreenCapture();
  const [isLoading, setIsLoading] = useState(false);

  const handleCaptureScreen = async () => {
    try {
      setIsLoading(true);
      const timestamp = new Date().toISOString().slice(0, 10);
      await captureScreenshot('main', `web3-screenshot-${timestamp}.png`);
      toast.success('Screenshot capturado com sucesso!');
    } catch (error) {
      toast.error('Erro ao capturar screenshot');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateReport = async () => {
    try {
      setIsLoading(true);
      const timestamp = new Date().toISOString().slice(0, 10);
      await generateReport(
        'Web3 Registry - Projeto Educacional',
        contractAddress,
        transactionHash || 'Pendente',
        networkName,
        dataRegistered || 'Nenhum dado registrado',
        `Blockchain_E2_${timestamp}.pdf`
      );
      toast.success('Relatório PDF gerado com sucesso!');
    } catch (error) {
      toast.error('Erro ao gerar relatório PDF');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-slate-800 border-slate-700 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Captura e Exportação
      </h3>
      <div className="space-y-3">
        <Button
          onClick={handleCaptureScreen}
          disabled={isLoading}
          className="w-full gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          variant="default"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Capturando...
            </>
          ) : (
            <>
              <ImageIcon className="w-4 h-4" />
              Capturar Screenshot
            </>
          )}
        </Button>

        <Button
          onClick={handleGenerateReport}
          disabled={isLoading}
          className="w-full gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
          variant="default"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Gerando...
            </>
          ) : (
            <>
              <FileText className="w-4 h-4" />
              Gerar Relatório PDF
            </>
          )}
        </Button>

        <div className="bg-slate-700 rounded-lg p-3 text-sm text-slate-300">
          <p className="font-medium mb-2">Arquivos Disponíveis:</p>
          <ul className="space-y-1 text-xs">
            <li className="flex items-center gap-2">
              <Download className="w-3 h-3" />
              Screenshot em PNG
            </li>
            <li className="flex items-center gap-2">
              <Download className="w-3 h-3" />
              Relatório em PDF (1 página)
            </li>
          </ul>
        </div>
      </div>
    </Card>
  );
}
