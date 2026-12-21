# Base da Central · etapa 1

Uso exclusivo com dados fictícios. A tela inicial é provisória para integração com o trabalho de interface. Claude pode substituir a apresentação mantendo as ações em src/app/auth e src/server.

1. Usar Node 22 ou 24, npm ci e npm run dev. Sem configuração, a página apenas informa que falta o banco.
2. Em um projeto Supabase isolado, aplicar uma vez supabase/migrations/202612210001_base.sql como administrador. Desativar inscrições abertas. Criar usuários de treinamento em Auth. Para cada conta, o administrador registra o perfil no editor SQL, substituindo o marcador pelo UUID correto.
   `insert into public.perfis (id,papel) values ('<UUID>', 'direcao');`
3. Copiar .env.example para .env.local, preencher URL e chave publicável do projeto e reiniciar. Nunca usar credencial administrativa. Nenhum dado real neste ambiente.
4. Direção aprova informações. Direção e recepção operam a fila. O pedido pertence inicialmente a quem o abre. Profissional lê informações válidas e apenas pedidos atribuídos a ele. Mudanças de perfil e atribuições externas à fila exigem administrador nesta versão.
5. Cada pedido usa um código único FICT-01 até FICT-99999, com pelo menos dois dígitos. Respostas são registros internos. Encerrar tira da fila, sem apagar do banco. Prazo local de Vilhena.
6. npm test verifica a migração usando PGlite com papéis e auth.uid simulados. npm run check e npm run build verificam TypeScript e compilação. Falta a direção percorrer dez casos na interface com login real de treinamento.

Pendências antes de publicar: revisar sessão prolongada e expiração, acessos no Supabase real, auditoria, reatribuição e revisão cruzada. A interface GeradorDeRascunho é apenas contrato de código. Não há provedor conectado, envio ou integração de agenda.
