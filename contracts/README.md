# Contrato Solidity - DataRegistry

## Descrição

O contrato `DataRegistry.sol` é um contrato educacional que demonstra como registrar dados permanentemente na blockchain. É perfeito para aprender sobre:

- Estruturas de dados em Solidity
- Eventos e logs
- Mapeamentos
- Funções de leitura e escrita
- Segurança básica (validações)

## Funcionalidades

### Registrar Dados
```solidity
function registerData(string memory _data) public
```
Permite que qualquer usuário registre uma string de dados na blockchain.

**Validações:**
- Dados não podem estar vazios
- Máximo de 256 caracteres

**Emite evento:** `DataRegistered`

### Consultar Dados

#### Total de Registros
```solidity
function getTotalEntries() public view returns (uint256)
```

#### Registro Específico
```solidity
function getEntry(uint256 _index) public view returns (DataEntry memory)
```

#### Últimos N Registros
```solidity
function getRecentEntries(uint256 _count) public view returns (DataEntry[] memory)
```

#### Registros por Endereço
```solidity
function getEntriesByAddress(address _address) public view returns (DataEntry[] memory)
```

## Deploy em Testnet

### Passo 1: Abrir Remix IDE
1. Acesse https://remix.ethereum.org
2. Crie um novo arquivo: `DataRegistry.sol`
3. Copie o conteúdo do contrato

### Passo 2: Compilar
1. Clique em "Solidity Compiler" (lado esquerdo)
2. Selecione versão `0.8.20` ou superior
3. Clique em "Compile DataRegistry.sol"

### Passo 3: Deploy
1. Clique em "Deploy & Run Transactions"
2. Selecione "Injected Provider - MetaMask" como ambiente
3. Conecte sua carteira MetaMask
4. Selecione uma rede de teste (Sepolia, Goerli, etc.)
5. Clique em "Deploy"

### Passo 4: Interagir
1. Após deploy, o contrato aparecerá em "Deployed Contracts"
2. Use a função `registerData()` para registrar dados
3. Use `getTotalEntries()` para ver quantos registros existem
4. Use `getRecentEntries(10)` para ver os últimos 10 registros

## Estrutura de Dados

### DataEntry
```solidity
struct DataEntry {
    address registeredBy;  // Endereço de quem registrou
    string data;           // Dados registrados
    uint256 timestamp;     // Timestamp do bloco
    uint256 blockNumber;   // Número do bloco
}
```

## Eventos

### DataRegistered
```solidity
event DataRegistered(
    address indexed registeredBy,
    string data,
    uint256 indexed entryIndex,
    uint256 timestamp
);
```

Disparado sempre que dados são registrados com sucesso.

## Casos de Uso Educacionais

1. **Rastreamento de Produtos:** Registre "Produto enviado", "Em trânsito", "Entregue"
2. **Certificados:** Registre hashes de certificados para verificação
3. **Logs Imutáveis:** Crie um histórico permanente de eventos
4. **Votação:** Registre votos de forma transparente
5. **Auditoria:** Mantenha registros auditáveis de ações

## Segurança

Este é um contrato educacional. Para produção, considere:

- Adicionar controle de acesso (onlyOwner)
- Implementar pausas de emergência
- Adicionar limite de taxa (rate limiting)
- Auditar com profissionais
- Testar extensivamente em testnet

## Custo de Gas

- `registerData()`: ~50,000 - 100,000 gas (varia com tamanho dos dados)
- Funções de leitura: 0 gas (view functions)

## Redes Suportadas

Qualquer rede EVM compatível:
- Ethereum Mainnet
- Sepolia Testnet
- Goerli Testnet
- Polygon
- Arbitrum
- Optimism
- E muitas outras...
