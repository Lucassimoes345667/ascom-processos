-- =====================================================================
-- SQL para configurar o banco de dados do ASCOM Processos no Supabase
-- =====================================================================
-- Cole este SQL inteiro no SQL Editor do Supabase e clique em RUN
-- =====================================================================

-- Cria a tabela que vai armazenar todos os dados do app
CREATE TABLE IF NOT EXISTS public.ascom_dados (
  chave TEXT PRIMARY KEY,
  valor JSONB NOT NULL,
  atualizado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Habilita Row Level Security (segurança nas linhas)
ALTER TABLE public.ascom_dados ENABLE ROW LEVEL SECURITY;

-- Permite que qualquer pessoa LEIA os dados (todos veem o mesmo conteúdo)
CREATE POLICY "Todos podem ler"
  ON public.ascom_dados
  FOR SELECT
  USING (true);

-- Permite que qualquer pessoa INSIRA dados
CREATE POLICY "Todos podem inserir"
  ON public.ascom_dados
  FOR INSERT
  WITH CHECK (true);

-- Permite que qualquer pessoa ATUALIZE dados (todos editam o mesmo conteúdo)
CREATE POLICY "Todos podem atualizar"
  ON public.ascom_dados
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Habilita Realtime nesta tabela (para sincronização em tempo real)
ALTER PUBLICATION supabase_realtime ADD TABLE public.ascom_dados;

-- =====================================================================
-- Pronto! Volte para o tutorial e siga para o próximo passo.
-- =====================================================================
