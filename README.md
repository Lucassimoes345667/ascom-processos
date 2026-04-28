# ASCOM Processos - FAEMG SENAR

App de mapeamento de processos da ASCOM com **dados compartilhados em tempo real**.

---

## 📋 O que você precisa antes de começar

- Uma conta de e-mail
- Um navegador (Chrome, Edge, Firefox...)
- Cerca de **30 minutos** de paciência

**Você NÃO precisa**:
- ❌ Saber programar
- ❌ Instalar nada no computador
- ❌ Pagar nada (tudo é gratuito)

---

## 🎯 Visão geral do que vai acontecer

```
1. Criar conta no Supabase ───► Banco de dados (5 min)
2. Criar conta no GitHub ─────► Onde o código fica (5 min)
3. Subir o código no GitHub ──► Upload dos arquivos (10 min)
4. Criar conta no Vercel ─────► Hospeda o app online (5 min)
5. Conectar Vercel + GitHub ──► Deploy automático (5 min)
6. Pronto! Você terá uma URL ─► Tipo: ascom.vercel.app
```

---

## FASE 1️⃣ — Criar o banco de dados (Supabase)

### 1.1. Criar conta
1. Acesse: **https://supabase.com**
2. Clique em **"Start your project"** (botão verde no topo)
3. Faça login com **GitHub** (mais fácil) OU com e-mail e senha
4. Confirme o e-mail se for o caso

### 1.2. Criar o projeto
1. Após logar, você verá o painel. Clique em **"New project"**
2. Escolha uma organização (provavelmente o nome da sua conta)
3. Preencha:
   - **Name**: `ascom-faemg` (ou o nome que quiser)
   - **Database Password**: clique em **"Generate a password"** e **COPIE A SENHA num lugar seguro** (você não vai precisar dela mas é bom guardar)
   - **Region**: `South America (São Paulo)` (mais rápido para o Brasil)
   - **Pricing Plan**: deixe em **Free**
4. Clique em **"Create new project"**
5. Espere uns 2 minutos enquanto o Supabase cria o banco (vai aparecer uma tela de loading)

### 1.3. Criar a tabela do banco
1. Quando o projeto estiver pronto, no menu esquerdo clique em **"SQL Editor"** (ícone de terminal `</>`)
2. Clique em **"New query"**
3. Abra o arquivo `supabase_setup.sql` da pasta do projeto **(no Bloco de Notas mesmo serve)**
4. Copie TODO o conteúdo do arquivo
5. Cole no editor SQL do Supabase
6. Clique no botão verde **"Run"** (ou pressione Ctrl+Enter)
7. Deve aparecer **"Success. No rows returned"** lá embaixo. Se der erro, me chame.

### 1.4. Pegar as credenciais (URL e chave)
1. No menu esquerdo, clique no ícone de **engrenagem** (⚙️ Settings) lá embaixo
2. Clique em **"API"** dentro de Settings
3. Você vai ver duas informações importantes — **abra um Bloco de Notas e copie as duas:**
   - **Project URL**: algo tipo `https://xxxxxxxxx.supabase.co`
   - **Project API keys** → **`anon` `public`**: uma chave longa começando com `eyJ...`

⚠️ **Guarde essas duas informações** — você vai usar na fase 5.

✅ **Fase 1 concluída! Banco está pronto.**

---

## FASE 2️⃣ — Criar conta no GitHub

Pule essa fase se você já tem conta no GitHub.

1. Acesse: **https://github.com/signup**
2. Preencha e-mail, senha, nome de usuário
3. Confirme o e-mail
4. Pronto. Volte aqui.

---

## FASE 3️⃣ — Subir o código no GitHub

### 3.1. Criar um repositório novo
1. Faça login no GitHub
2. No canto superior direito, clique no **"+"** e depois em **"New repository"**
3. Preencha:
   - **Repository name**: `ascom-processos`
   - **Description**: `App ASCOM FAEMG SENAR` (opcional)
   - Deixe **Public** marcado (necessário para o plano grátis do Vercel)
   - **NÃO marque** nenhuma das opções "Add a README", ".gitignore" ou "license"
4. Clique em **"Create repository"**

### 3.2. Subir os arquivos do projeto
Você vai ver uma tela com várias instruções. Ignore tudo isso. Faça assim:

1. Clique no link **"uploading an existing file"** que aparece na tela ("…or upload existing files…")
   - Ou vá direto em: `https://github.com/SEU_USUARIO/ascom-processos/upload/main`

2. **Arraste TODOS os arquivos da pasta do projeto** para a área de upload do GitHub. Os arquivos são:
   ```
   📁 src/
       App.jsx
       main.jsx
       supabase.js
   📄 .env.example
   📄 .gitignore
   📄 index.html
   📄 package.json
   📄 README.md
   📄 supabase_setup.sql
   📄 vite.config.js
   ```

3. Espere todos terminarem de fazer upload (vai aparecer uma barrinha pra cada um)

4. Lá embaixo, no campo **"Commit changes"**, deixe o texto padrão e clique no botão verde **"Commit changes"**

5. Aguarde uns segundos. A página vai recarregar mostrando todos os arquivos.

✅ **Fase 3 concluída! Código está no GitHub.**

---

## FASE 4️⃣ — Criar conta no Vercel

1. Acesse: **https://vercel.com/signup**
2. Clique em **"Continue with GitHub"** (mais fácil — usa sua conta do GitHub)
3. Autorize o Vercel a acessar sua conta do GitHub
4. Quando perguntar sobre o plano, escolha **"Hobby"** (é o gratuito)
5. Pode pular qualquer pergunta sobre time, organização etc.

✅ **Conta criada.**

---

## FASE 5️⃣ — Hospedar o app no Vercel

### 5.1. Importar o projeto do GitHub
1. No painel do Vercel, clique em **"Add New..."** → **"Project"**
2. Você verá uma lista dos seus repositórios do GitHub
3. Encontre **`ascom-processos`** e clique em **"Import"**

### 5.2. Configurar variáveis de ambiente
**Esta parte é a MAIS IMPORTANTE** — sem isso o app não conecta no banco.

Antes de clicar em Deploy, role a página até encontrar **"Environment Variables"** (Variáveis de ambiente).

Você precisa adicionar **DUAS** variáveis:

**Variável 1:**
- **Name**: `VITE_SUPABASE_URL`
- **Value**: cole aqui o **Project URL** do Supabase (lembra que copiou na fase 1.4?)

Clique em **"Add"**.

**Variável 2:**
- **Name**: `VITE_SUPABASE_ANON_KEY`
- **Value**: cole aqui a **chave `anon public`** do Supabase

Clique em **"Add"**.

### 5.3. Fazer o deploy
1. Clique no botão grande azul **"Deploy"**
2. Espere uns 2 minutos (vai aparecer animação de fogos quando terminar)
3. Quando aparecer **"Congratulations!"**, clique em **"Continue to Dashboard"** ou no preview
4. **Sua URL pública vai ser algo como**: `https://ascom-processos.vercel.app`

🎉 **Pronto! O app está no ar!**

---

## FASE 6️⃣ — Testar e compartilhar

### Testando
1. Abra a URL do Vercel no celular E no computador ao mesmo tempo
2. Crie um projeto em um deles
3. Em até 1 segundo, ele aparece no outro
4. Edite — atualiza nos dois automaticamente

### Compartilhando
- **Por WhatsApp/E-mail**: copie a URL e mande
- **Para QR Code**: use https://qr-code-generator.com (gratuito)
- **Para encurtar o link**: use https://bit.ly ou https://encurtador.com.br

---

## 🐛 Problemas comuns

### "O app abre mas fica na tela de carregamento eterna"
- As variáveis de ambiente estão erradas. Vá em Vercel → Project → Settings → Environment Variables e confira se `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` estão corretas.
- Depois de corrigir, vá em Deployments → clique nos três pontinhos do último deploy → **Redeploy**.

### "Erro ao salvar / Falha ao salvar"
- O SQL não foi executado direito. Volte para o Supabase → SQL Editor → cole o `supabase_setup.sql` e execute novamente.

### "Os dados aparecem para mim mas não para a outra pessoa"
- Provavelmente o Realtime não foi habilitado. No Supabase, vá em **Database** → **Replication** → marque a tabela `ascom_dados`.

### "Apareceu erro de build no Vercel"
- Provavelmente tem algum arquivo faltando no GitHub. Confira se subiu TODOS os arquivos, especialmente `package.json` e `vite.config.js`.

---

## 🔄 Como atualizar o app no futuro

Quando quiser mudar algo:
1. Vá ao GitHub no repositório `ascom-processos`
2. Clique no arquivo que quer editar (ex: `src/App.jsx`)
3. Clique no ícone de lápis (✏️) para editar
4. Faça as mudanças, role até o final, clique em **"Commit changes"**
5. **O Vercel detecta automaticamente e atualiza o app no ar em 1-2 minutos**

---

## 📞 Se travar em algum ponto

Volte aqui no Claude e me diga **EXATAMENTE em que passo** parou. Seja específico:
- "Estou no passo 5.2 e não acho onde adicionar Environment Variables"
- "Cliquei em Deploy no passo 5.3 e deu erro X"

Eu te ajudo a destravar.

---

**Boa sorte! 🌿**
