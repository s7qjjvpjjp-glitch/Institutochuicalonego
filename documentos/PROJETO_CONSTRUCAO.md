# Central do Instituto: projeto de construção

Versão 1 · 21/12/2026 · Proposta de Claude, aguardando aprovação da direção.

## O que é
Um site com login, aberto no computador e no celular da recepção, que reúne atendimento, pedidos pendentes e marketing. A pessoa da recepção decide; a IA sugere.

## Telas
| Tela | O que faz |
|---|---|
| Conversas | Mostra a mensagem, sugere a resposta e a recepcionista aprova |
| Pendências | Todo pedido tem responsável, próxima ação e prazo. Vencidos aparecem primeiro |
| Informações aprovadas | Preços, serviços, horários e textos que a IA pode usar |
| Marketing | Calendário de publicações com rascunho, revisão, aprovado e publicado |
| Resultados | Tempo de resposta, pedidos sem solução, agendamentos, comparecimentos e origem |
| Acessos | Direção, recepção e profissionais, cada um com sua permissão |

## Ferramentas de construção
| Peça | Escolha | Motivo |
|---|---|---|
| Código | GitHub, TypeScript e Next.js | As duas IAs trabalham no mesmo projeto com histórico |
| Site no ar | Netlify | Publica a partir do GitHub e permite testar antes |
| Login e banco de dados | Supabase, região São Paulo | Login, permissões por usuário e backup conforme o plano |
| IA | API da Anthropic, pelo servidor | Reaproveita as regras já testadas. A chave nunca aparece no site |
| WhatsApp | API oficial da Meta | Caminho oficial, sem automação do WhatsApp Web |
| Artes | Canva | A equipe consegue editar |

Fora do projeto inicial: n8n, Chatwoot, plugins e skills externas. Entram só diante de uma falha concreta que resolvam.

**A confirmar antes de contratar:** planos, custos e contrato de dados de Netlify, Supabase e Anthropic; preço por mensagem da Meta; se o número atual pode ser usado na API e continuar no aplicativo do celular.

## Limite conhecido
O Simples Dental informa não oferecer API para outros sistemas. A Central **não grava na agenda**. Ela cria a tarefa "gravar na agenda", e a recepção confirma depois de gravar. Se o fornecedor liberar outro caminho oficial, essa peça é trocada.

## Etapas e prova de conclusão
| Etapa | Entrega | Está pronta quando |
|---|---|---|
| 1. Base | Login, Conversas com mensagens digitadas, Pendências, Informações aprovadas | A direção entra, atende 10 casos fictícios e nenhum pedido fica sem dono |
| 2. WhatsApp de teste | Número de teste da Meta recebendo e enviando após aprovação humana | Mensagem de teste chega, é respondida e registrada uma única vez |
| 3. Marketing | Calendário, aprovação e resultados | Um mês de publicações planejado e aprovado dentro da Central |
| 4. Uso real assistido | Número da clínica, recepção treinada | Autorizações abaixo cumpridas e volta ao modo manual testada |
| 5. Automação limitada | Lembretes e resposta fora do horário | Direção escolhe, com dados da etapa 4 |

## Dados principais
- `contatos`: código, telefone cifrado, autorização por finalidade, sinal "encaminhar para a equipe" visível só à direção
- `conversas` e `mensagens`: canal, texto, horário, autor, estado de envio, identificador da Meta sem repetição
- `rascunhos`: texto sugerido, texto enviado, quem aprovou
- `pendencias`: tipo, responsável, próxima ação, prazo, estado, desfecho
- `informacoes`: assunto, texto exato, quem aprovou, validade
- `publicacoes`: data, canal, texto, arte, profissional responsável, estado, quem aprovou
- `registro`: quem fez o quê e quando

## Divisão do trabalho
| Claude | ChatGPT (Codex) |
|---|---|
| Telas, regras de resposta e segurança já testadas, identidade visual | Banco, login, permissões por usuário |
| Módulo de marketing | Recebimento e envio da Meta, com número de teste |
| Revisa o código do ChatGPT | Revisa o código do Claude |

Regras: um ramo por tarefa, `main` só recebe código revisado pela outra IA, dados fictícios, nenhuma chave no repositório, sem novas rodadas de conversa sem código. O modelo `piloto/index.html` é a referência das regras de atendimento.

## O que depende da direção
**Para a etapa 1:** aprovar este projeto, deixar o repositório privado e criar as contas de Netlify e Supabase em nome da clínica.
**Para a etapa 2:** conta empresarial da Meta.
**Para a etapa 4:** autorização para tratar mensagens reais, revisão de privacidade, textos de saúde aprovados por profissional e responsável por urgência definido.

## Marketing
**Situação: nada produzido ainda.** Existem regras e ideias, sem marca, artes, calendário ou anúncio.
1. **Marca:** logo, cores, letras e tom.
2. **Três primeiras peças:** apresentação da clínica, como marcar e uma dúvida comum.
3. **Um mês de calendário,** com foco em odontologia e aprovação dos profissionais.
4. **Perfil da Empresa no Google** revisado.
5. **Anúncios** só com a recepção respondendo em dia e verba aprovada.

A marca não depende da Central e pode começar já.
