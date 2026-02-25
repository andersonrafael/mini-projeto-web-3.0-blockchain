# Web3 Registry - Aplicação Educacional de Blockchain

Uma aplicação Web3 elegante e educacional que demonstra como registrar dados permanentemente em uma blockchain. Perfeita para aprender sobre descentralização, contratos inteligentes e integração com MetaMask.

## Características Principais

### 🔗 Integração com Blockchain
- **Contrato Solidity** para registro imutável de dados
- **MetaMask Integration** para autenticação Web3
- **Suporte a múltiplas redes** (Sepolia, Polygon, Arbitrum, etc.)
- **Histórico de transações** com links para explorer

### 🎨 Interface Elegante
- Design moderno com tema escuro profissional
- Componentes responsivos e acessíveis
- Gradientes e animações suaves
- Paleta de cores cyan/blue para tema Web3

### 📊 Funcionalidades
- Formulário para registrar dados na blockchain
- Visualização de histórico de transações
- Captura de screenshots da interface
- Geração automática de relatório PDF (1 página)
- Painel de instruções passo a passo
- Exibição de endereço do contrato e links para explorer

### 🔐 Segurança
- Validação de endereços Ethereum
- Verificação de transações
- Armazenamento seguro de dados no banco de dados
- Autenticação via OAuth

## Arquitetura

```
web3_blockchain_project/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── hooks/            # Hooks customizados (useMetamask, useScreenCapture)
│   │   ├── pages/            # Páginas (Home)
│   │   └── lib/              # Configuração tRPC
│   └── public/               # Arquivos estáticos
├── server/                    # Backend Express + tRPC
│   ├── db.ts                 # Funções de banco de dados
│   ├── routers.ts            # Procedimentos tRPC
│   ├── web3Utils.ts          # Utilitários Web3
│   └── _core/                # Configuração interna
├── contracts/                # Contratos Solidity
│   ├── DataRegistry.sol      # Contrato principal
│   └── README.md             # Documentação do contrato
├── drizzle/                  # Schema do banco de dados
└── package.json              # Dependências
```

## Começando

### Pré-requisitos
- Node.js 18+
- pnpm
- MetaMask instalado no navegador
- Testnet ETH (Sepolia, Goerli, etc.)

### Instalação

```bash
# Clonar repositório
git clone <repository-url>
cd web3_blockchain_project

# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env.local

# Iniciar servidor de desenvolvimento
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`

## Uso

### 1. Conectar MetaMask
Clique em "Conectar MetaMask" no canto superior direito. Selecione uma rede de teste (Sepolia recomendada).

### 2. Registrar Dados
Preencha o formulário com os dados que deseja registrar (ex: "Produto enviado", "Certificado emitido").

### 3. Confirmar Transação
Clique em "Registrar na Blockchain" e confirme a transação no MetaMask.

### 4. Visualizar Transação
Os dados registrados aparecem no painel "Transações Recentes" com link para o explorer.

### 5. Capturar e Exportar
Use os botões "Capturar Screenshot" e "Gerar Relatório PDF" para documentar seu trabalho.

## Contrato Solidity

### DataRegistry.sol
Contrato educacional que permite:
- Registrar dados (strings) na blockchain
- Consultar registros por índice
- Listar últimos N registros
- Buscar registros por endereço

**Funções principais:**
```solidity
registerData(string memory _data)           // Registra dados
getTotalEntries() -> uint256                // Total de registros
getEntry(uint256 _index) -> DataEntry       // Obter registro específico
getRecentEntries(uint256 _count) -> array   // Últimos N registros
getEntriesByAddress(address) -> array       // Registros de um endereço
```

### Deploy em Testnet

1. Abra [Remix IDE](https://remix.ethereum.org)
2. Crie novo arquivo `DataRegistry.sol`
3. Copie o conteúdo de `contracts/DataRegistry.sol`
4. Compile com versão 0.8.20+
5. Selecione "Injected Provider - MetaMask"
6. Conecte sua carteira
7. Clique em "Deploy"

## Banco de Dados

### Tabelas

**users**
- Armazena informações de usuários autenticados
- Campos: id, openId, name, email, role, createdAt, updatedAt

**transactions**
- Histórico de transações blockchain
- Campos: id, userId, transactionHash, contractAddress, functionName, dataRegistered, blockNumber, gasUsed, status, network, userAddress, createdAt, updatedAt

**deployedContracts**
- Contratos deployados pelos usuários
- Campos: id, userId, contractAddress, contractName, network, deploymentHash, abi, bytecode, createdAt, updatedAt

## Testes

```bash
# Executar testes
pnpm test

# Testes incluem:
# - Validação de endereços Ethereum
# - Validação de hashes de transação
# - Utilitários Web3
# - Autenticação e logout
```

## Variáveis de Ambiente

```env
DATABASE_URL=mysql://user:password@host/database
JWT_SECRET=your_jwt_secret
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
```

## Tecnologias Utilizadas

### Frontend
- **React 19** - Framework UI
- **Tailwind CSS 4** - Estilização
- **TypeScript** - Type safety
- **html2canvas** - Captura de screenshots
- **jsPDF** - Geração de PDFs
- **Lucide React** - Ícones

### Backend
- **Express 4** - Framework web
- **tRPC 11** - RPC framework
- **Drizzle ORM** - Query builder
- **MySQL** - Banco de dados
- **TypeScript** - Type safety

### Blockchain
- **Solidity 0.8.20** - Linguagem de contratos
- **Remix IDE** - Desenvolvimento de contratos
- **MetaMask** - Carteira Web3
- **Etherscan** - Explorer de blockchain

## Fluxo de Dados

```
Usuário
  ↓
MetaMask (Autenticação)
  ↓
Frontend React (Interface)
  ↓
tRPC (API)
  ↓
Backend Express
  ↓
Banco de Dados MySQL
  ↓
Blockchain (Contrato Inteligente)
```

## Segurança

- ✅ Validação de endereços Ethereum
- ✅ Verificação de hashes de transação
- ✅ Autenticação OAuth
- ✅ Proteção de dados sensíveis
- ✅ HTTPS em produção
- ✅ Rate limiting (recomendado)

## Performance

- 📊 Lazy loading de componentes
- 🔄 Caching de transações
- ⚡ Otimização de bundle
- 🎯 Code splitting automático
- 📱 Responsividade mobile-first

## Casos de Uso Educacionais

1. **Rastreamento de Produtos** - Registre status de envios
2. **Certificados** - Registre hashes de certificados
3. **Logs Imutáveis** - Crie histórico permanente de eventos
4. **Votação Transparente** - Registre votos de forma descentralizada
5. **Auditoria** - Mantenha registros auditáveis

## Limitações

- Contrato é educacional (sem controle de acesso em produção)
- Testnet apenas (não use em mainnet sem auditoria)
- Sem limite de taxa (rate limiting recomendado)
- Sem pausas de emergência

## Próximos Passos

Para produção, considere:
- Adicionar controle de acesso (onlyOwner)
- Implementar pausas de emergência
- Adicionar limite de taxa
- Auditar contrato com profissionais
- Testar extensivamente em testnet

## Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do contrato em `contracts/README.md`
2. Consulte os testes em `server/web3Utils.test.ts`
3. Revise o código do frontend em `client/src/`

## Licença

MIT - Veja LICENSE para detalhes

## Autor

Desenvolvido como projeto educacional de integração Web3

---

**Última atualização:** 24 de fevereiro de 2026

**Status:** ✅ Funcional e Testado
