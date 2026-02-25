import { useCallback } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function useScreenCapture() {
  const captureScreenshot = useCallback(async (elementId: string, filename: string) => {
    try {
      const element = document.getElementById(elementId);
      if (!element) {
        throw new Error(`Element with id "${elementId}" not found`);
      }

      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = filename;
      link.click();

      return canvas.toDataURL('image/png');
    } catch (error) {
      console.error('Error capturing screenshot:', error);
      throw error;
    }
  }, []);

  const generatePDF = useCallback(async (
    title: string,
    content: string,
    filename: string
  ) => {
    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;

      let yPosition = margin;

      pdf.setFontSize(24);
      pdf.setTextColor(31, 41, 55);
      pdf.text(title, margin, yPosition);
      yPosition += 15;

      pdf.setDrawColor(200, 200, 200);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      pdf.setFontSize(11);
      pdf.setTextColor(55, 65, 81);

      const lines = pdf.splitTextToSize(content, contentWidth);
      lines.forEach((line: string) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(line, margin, yPosition);
        yPosition += 7;
      });

      pdf.save(filename);
      return true;
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }, []);

  const generateReport = useCallback(async (
    projectName: string,
    contractAddress: string,
    transactionHash: string,
    networkName: string,
    dataRegistered: string,
    filename: string
  ) => {
    const reportContent = `
RELATÓRIO DE PROJETO WEB3 - INTEGRAÇÃO COM BLOCKCHAIN

Projeto: ${projectName}
Data: ${new Date().toLocaleDateString('pt-BR')}
Hora: ${new Date().toLocaleTimeString('pt-BR')}

RESUMO EXECUTIVO
Este relatório documenta a execução bem-sucedida de um projeto educacional de integração com blockchain, demonstrando o registro permanente de dados em uma rede descentralizada.

INFORMAÇÕES DO CONTRATO
Endereço do Contrato: ${contractAddress}
Rede: ${networkName}
Hash da Transação: ${transactionHash}

DADOS REGISTRADOS
${dataRegistered}

PROCESSO REALIZADO
1. Conexão com carteira MetaMask
2. Seleção de rede de teste (${networkName})
3. Registro de dados no contrato inteligente
4. Confirmação da transação
5. Visualização no explorer da blockchain

APRENDIZADOS
- Compreensão de como funciona a descentralização
- Experiência prática com contratos inteligentes
- Entendimento de transações na blockchain
- Familiarização com ferramentas Web3 (MetaMask)

CONCLUSÃO
O projeto foi executado com sucesso, demonstrando de forma prática e educacional como dados podem ser registrados permanentemente em uma blockchain, criando um registro imutável e descentralizado.

---
Relatório gerado automaticamente pela plataforma Web3 Registry
    `.trim();

    return generatePDF(
      'Relatório Web3 - Integração com Blockchain',
      reportContent,
      filename
    );
  }, [generatePDF]);

  return {
    captureScreenshot,
    generatePDF,
    generateReport,
  };
}
