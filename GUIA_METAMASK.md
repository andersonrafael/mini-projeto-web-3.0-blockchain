# 🦊 Guia Completo: Como Conectar MetaMask à Web3 Registry

## O que é MetaMask?

MetaMask é uma **carteira digital** que permite interagir com aplicações blockchain (Web3) diretamente do navegador. É como uma "conta bancária" descentralizada onde você controla suas criptomoedas e dados.

---

## ✅ Passo 1: Instalar MetaMask

### No Chrome, Edge ou Brave:

1. Acesse a **Chrome Web Store**: https://chrome.google.com/webstore
2. Procure por **"MetaMask"**
3. Clique em **"Adicionar ao Chrome"** (ou navegador)
4. Confirme as permissões

### No Firefox:

1. Acesse **Firefox Add-ons**: https://addons.mozilla.org
2. Procure por **"MetaMask"**
3. Clique em **"Adicionar ao Firefox"**

### No Safari (macOS):

1. Acesse a **App Store** do Mac
2. Procure por **"MetaMask"**
3. Clique em **"Obter"**

**Resultado:** Um ícone de raposa 🦊 aparecerá na barra de ferramentas do navegador.

---

## 📝 Passo 2: Criar uma Conta MetaMask

### Primeira vez usando MetaMask:

1. Clique no ícone 🦊 na barra de ferramentas
2. Clique em **"Começar"**
3. Escolha **"Criar uma carteira"**
4. Defina uma **senha forte** (mínimo 8 caracteres)
5. **Confirme a senha**
6. Leia e aceite os **Termos de Uso**

### Backup - MUITO IMPORTANTE ⚠️

1. MetaMask mostrará uma **"Frase de Recuperação"** (12 palavras)
2. **COPIE E GUARDE EM LOCAL SEGURO** (papel, arquivo criptografado, etc.)
3. ⚠️ **NUNCA compartilhe esta frase com ninguém**
4. Confirme que você salvou clicando nas palavras na ordem correta

**Sem a frase de recuperação, você perderá acesso à sua carteira permanentemente!**

---

## 🌐 Passo 3: Selecionar uma Rede de Teste

Para usar a Web3 Registry **sem gastar dinheiro real**, use uma rede de teste.

### Mudar para Sepolia Testnet:

1. Clique no ícone 🦊 do MetaMask
2. No topo, clique em **"Ethereum Mainnet"** (ou a rede atual)
3. Procure por **"Sepolia"** na lista
4. Clique em **"Sepolia"**

**Pronto!** Você está agora na rede de teste.

### Outras Redes Disponíveis:

- **Sepolia** ⭐ (Recomendado - mais rápido)
- **Goerli** (Alternativa)
- **Polygon Mumbai** (Polygon testnet)
- **Arbitrum Sepolia** (Arbitrum testnet)

---

## 💰 Passo 4: Obter Testnet ETH (Gratuito)

Para registrar dados na blockchain, você precisa de um pouco de **ETH de teste** (não é dinheiro real!).

### Faucet Sepolia (Gratuito):

1. Copie seu **endereço de carteira**:
   - Clique no ícone 🦊
   - Clique em seu endereço (começa com 0x...)
   - Clique em **"Copiar"**

2. Acesse um **Faucet** (torneira de teste):
   - **Alchemy Faucet**: https://sepoliafaucet.com
   - **Infura Faucet**: https://www.infura.io/faucet/sepolia
   - **Chainlink Faucet**: https://faucets.chain.link

3. Cole seu endereço no faucet
4. Clique em **"Enviar"** ou **"Solicitar"**
5. Aguarde alguns segundos

**Resultado:** Você receberá 0.5 a 1 ETH de teste em sua carteira!

---

## 🔗 Passo 5: Conectar à Web3 Registry

### Na aplicação Web3 Registry:

1. Abra a aplicação em seu navegador
2. Clique no botão **"Conectar MetaMask"** (canto superior direito)
3. Uma janela do MetaMask aparecerá
4. Clique em **"Conectar"** para autorizar a conexão
5. Selecione a conta que deseja usar
6. Clique em **"Próximo"**
7. Clique em **"Conectar"**

**Pronto!** Seu endereço de carteira aparecerá no canto superior direito.

---

## 📝 Passo 6: Registrar Dados na Blockchain

### Agora você pode usar a aplicação:

1. **Verifique que está conectado** - Seu endereço aparece no topo
2. **Verifique a rede** - Deve estar em "Sepolia" no MetaMask
3. **Preencha o formulário** - Digite os dados que deseja registrar
4. **Clique em "Registrar na Blockchain"**
5. **Confirme no MetaMask** - Uma janela aparecerá mostrando a transação
6. **Revise os detalhes**:
   - Endereço do contrato
   - Dados a registrar
   - Taxa de gas (custo em testnet é 0)
7. **Clique em "Confirmar"**

**Aguarde:** A transação será processada (geralmente 10-30 segundos em testnet).

---

## ✅ Verificar Transação no Explorer

### Após a transação ser confirmada:

1. Clique em **"Ver no Explorer"** na aplicação
2. Ou acesse manualmente:
   - **Sepolia Explorer**: https://sepolia.etherscan.io
   - Cole o **hash da transação** (começa com 0x...)

### No Explorer você verá:

- ✅ Status: **"Success"** (confirmada)
- 📊 Hash da transação
- 🔗 Endereço do contrato
- 📝 Dados registrados
- ⛽ Gas utilizado
- 📅 Data e hora

---

## 🆘 Problemas Comuns

### "MetaMask não está instalado"

**Solução:** Instale MetaMask seguindo o Passo 1 acima.

### "Conectar MetaMask" não funciona

**Solução:**
1. Recarregue a página (F5)
2. Verifique se MetaMask está aberto
3. Tente em outro navegador

### "Não tenho ETH de teste"

**Solução:** Use um Faucet (Passo 4) para obter testnet ETH gratuito.

### "Transação falhou"

**Possíveis causas:**
- Saldo insuficiente (obtenha mais no Faucet)
- Rede errada (verifique se está em Sepolia)
- Dados muito longos (máximo 256 caracteres)

**Solução:** Verifique os detalhes e tente novamente.

### "Não consigo ver minha transação no Explorer"

**Solução:**
1. Aguarde 1-2 minutos
2. Recarregue a página do Explorer
3. Verifique se está no Explorer correto (Sepolia)
4. Copie o hash corretamente

---

## 🔐 Dicas de Segurança

### ✅ Faça:
- ✅ Guarde sua frase de recuperação em local seguro
- ✅ Use uma senha forte
- ✅ Verifique sempre os detalhes antes de confirmar transações
- ✅ Use apenas redes de teste para aprender
- ✅ Mantenha MetaMask atualizado

### ❌ Não Faça:
- ❌ Compartilhe sua frase de recuperação
- ❌ Compartilhe sua chave privada
- ❌ Clique em links suspeitos
- ❌ Autorize transações sem verificar
- ❌ Use a mesma senha em vários lugares

---

## 📚 Próximos Passos

Após conectar e registrar dados:

1. **Capture um Screenshot** - Use o botão "Capturar Screenshot"
2. **Gere um Relatório PDF** - Use o botão "Gerar Relatório PDF"
3. **Explore o Explorer** - Veja sua transação no Etherscan
4. **Registre Mais Dados** - Teste com diferentes informações
5. **Aprenda Mais** - Leia sobre contratos inteligentes

---

## 🎓 Conceitos Importantes

### Carteira (Wallet)
Armazena suas criptomoedas e controla suas transações.

### Endereço (Address)
Seu identificador único na blockchain (começa com 0x...).

### Chave Privada (Private Key)
Prova de propriedade da carteira. **NUNCA compartilhe!**

### Frase de Recuperação (Seed Phrase)
12 palavras que recuperam sua carteira. **GUARDE COM SEGURANÇA!**

### Rede (Network)
Blockchain específica (Ethereum, Polygon, Arbitrum, etc.).

### Testnet
Rede de teste onde ETH é gratuito e sem valor real.

### Mainnet
Rede principal onde ETH tem valor real.

### Gas
Taxa paga para executar transações (em testnet é 0).

### Transação (Transaction)
Ação na blockchain (registrar dados, enviar tokens, etc.).

### Hash
Identificador único de uma transação.

### Explorer
Website para visualizar transações (Etherscan).

---

## 📞 Suporte

Se tiver dúvidas:

1. **Documentação MetaMask**: https://support.metamask.io
2. **Fórum Ethereum**: https://ethereum.org/community
3. **Discord Web3**: Procure por comunidades Ethereum
4. **YouTube**: Busque "MetaMask tutorial"

---

## 🎉 Parabéns!

Você agora sabe como:
- ✅ Instalar MetaMask
- ✅ Criar uma carteira
- ✅ Obter testnet ETH
- ✅ Conectar à Web3 Registry
- ✅ Registrar dados na blockchain
- ✅ Verificar transações

**Bem-vindo ao mundo Web3! 🚀**

---

*Última atualização: 24 de fevereiro de 2026*
*Guia criado para Web3 Registry - Aplicação Educacional de Blockchain*
