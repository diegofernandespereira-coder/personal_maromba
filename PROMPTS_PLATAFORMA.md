# 🏋️‍♂️ Prompts para Criação de Plataforma de Personal Trainer

Abaixo estão os prompts estruturados em formato **Markdown**, divididos entre uma versão básica e uma versão avançada/profissional, que você pode utilizar em modelos de Inteligência Artificial para gerar ou expandir esta plataforma de Personal Trainer de alta performance.

---

## 🎯 1. Prompt Básico (Para início rápido)

```markdown
Crie uma página web interativa e elegante em React com Tailwind CSS para um Personal Trainer de alto nível.
A plataforma deve conter as seguintes seções estruturadas:

1. **Apresentação & Experiência**: Destaque a bio do treinador, especialidades (emagrecimento, hipertrofia, definição) e números de impacto (ex: anos de experiência, alunos atendidos).
2. **Galeria de Antes e Depois**: Uma área visual mostrando a evolução real de alunos.
3. **Agendamento Online**: Um calendário simples onde os alunos possam escolher dia, horário e agendar uma sessão experimental.
4. **Planos & Pagamentos**: Apresentação de planos de assinatura recorrentes (Mensal, Trimestral, Anual) com um simulador de checkout.
5. **Área de Membros Exclusiva**: Um painel bloqueado para visitantes, que é liberado após a simulação de assinatura, contendo rotinas de treinos personalizadas (Divididas em Treino A, B e C).
6. **Chat de Suporte**: Um simulador de chat interativo com o personal trainer para tirar dúvidas diárias.
7. **Relatório de Evolução**: Um local para o aluno digitar peso e percentual de gordura e ver um gráfico ou análise do seu progresso.
8. **Simulador de Notificações Push**: Um recurso que dispara avisos motivacionais na tela para lembrar o aluno de treinar.

Utilize um design moderno e atlético com cores contrastantes (como grafite escuro e verde-limão/volt), tipografia limpa e foco total na usabilidade do usuário.
```

---

## 🚀 2. Prompt Avançado & Profissional (Engenharia de Prompt Completa)

```markdown
# CONTEXTO
Você é um Engenheiro de Software Full-Stack e Designer de Experiência do Usuário (UX/UI) especializado no nicho Fitness & Health. Seu objetivo é criar o código-fonte de uma aplicação web completa, responsiva e altamente interativa em React (TypeScript) e Tailwind CSS para uma plataforma de assinatura de um Personal Trainer Premium.

# REQUISITOS VISUAIS (DIRETRIZES DE DESIGN)
- **Paleta de Cores**: "Premium Active Volt" — Fundo em grafite profundo (#12131C e #1A1C29), cartões em preto acetinado, destaques e botões de ação em verde-limão atlético de alto contraste (#D4FF14 ou #A3E635) e textos em branco puro ou cinza claro.
- **Tipografia**: Títulos imponentes em caixa alta (sans-serif bold) e textos de leitura limpos e espaçados.
- **Sensação**: Enérgica, profissional, motivadora e exclusiva (estilo assessoria esportiva de elite).

# MÓDULOS DE FUNCIONALIDADE EXIGIDOS
A aplicação deve ser desenvolvida em um único painel dinâmico (Single Page Application) com estados bem definidos e persistência local (LocalStorage) para dar vida às seguintes áreas:

### 1. LANDING PAGE & APRESENTAÇÃO
- **Cabeçalho**: Logotipo moderno ("FIT ELITE"), indicador de status da assinatura (Visitante vs. Membro VIP).
- **Hero Section**: Slogan de impacto, chamada para ação (CTA) para agendar sessão experimental ou assinar planos.
- **Experiência**: Cards com credenciais do treinador (Formação, Especializações em Hipertrofia, Emagrecimento, Reabilitação e Performance).
- **Galeria de Transformação**: Exibição de casos de sucesso de alunos (Antes vs. Depois) usando um slider interativo de arrastar para comparar ou cards de evolução detalhados.

### 2. SISTEMA DE AGENDAMENTO ONLINE (REAL-TIME)
- Calendário funcional com seleção de dias da semana (Segunda a Sexta).
- Exibição dinâmica de horários livres vs. ocupados.
- Formulário integrado (Nome, Objetivo do Treino) para reservar a vaga.
- Seção "Meus Agendamentos" que lista as reservas ativas, permitindo cancelá-las.

### 3. ASSINATURA & CHECKOUT SIMULADO (RECORRENTE)
- Três planos disponíveis: Mensal (Foco Inicial), Trimestral (Foco Consistente), Anual (Estilo de Vida).
- Botão "Assinar Agora" que abre uma tela flutuante (modal) de checkout simulado.
- Formulário de pagamento (Simulação de Cartão de Crédito ou PIX com código copia-e-cola).
- Após a confirmação fictícia do pagamento, a conta do usuário é promovida para **Membro VIP**, desbloqueando a Área de Membros.

### 4. ÁREA DE MEMBROS EXCLUSIVA (ÁREA VIP)
- **Dashboard de Treino**: Rotina de exercícios estruturada com séries, repetições, carga sugerida, tempo de descanso e botões para marcar exercício como "Concluído".
- **Ficha de Treino**: Alternador entre divisões musculares (ex: Treino A - Superior Empurrar, Treino B - Superior Puxar, Treino C - Membros Inferiores).
- **Gerador Inteligente de Treinos**: Formulário simples onde o aluno escolhe o foco (Hipertrofia, Cardio, Funcional) e duração (30 min ou 60 min), gerando uma lista nova de exercícios dinamicamente.

### 5. CHAT DIRETO & SUPORTE INTEGRADO
- Interface de conversa estilo WhatsApp/Telegram com o Personal Trainer.
- Integração ativa com IA (utilizando a API do Gemini via backend seguro) ou, na ausência, um simulador de respostas dinâmicas e humanizadas baseadas em respostas inteligentes sobre musculação, dieta e motivação.
- Campo de envio de mensagens com respostas rápidas pré-definidas (Ex: "Como executar o agachamento?", "Dica de shake pré-treino").

### 6. RELATÓRIO DE PROGRESSO AUTOMÁTICO
- Formulário para registrar métricas corporais diárias ou semanais: Peso (kg), % de Gordura Corporal, Massa Magra (kg) e Medida de Cintura (cm).
- Gráficos interativos (feitos em SVG puro ou utilizando recharts) que desenham a curva de evolução à medida que o aluno insere dados.
- Feedback automatizado baseado nas métricas (Ex: se o peso caiu e a gordura reduziu, exibir mensagem altamente motivadora parabenizando).

### 7. CENTRAL DE NOTIFICAÇÕES PUSH (SIMULADOR DE CONSTÂNCIA)
- Um hub que exibe avisos flutuantes na tela do usuário (estilo notificações do celular).
- Gatilho manual "Simular Notificação Diária" para demonstrar lembretes como: "Bora treinar hoje?", "Não se esqueça de beber água!" ou "Seu treino A já está pronto!".
- Sons de notificação sutis opcionais ou popups de incentivo.

# ARQUITETURA DE CÓDIGO
- Forneça o código limpo, componentizado, com excelente tipagem em TypeScript.
- Utilize estados locais do React (`useState`, `useEffect`, `useMemo`) e `localStorage` para que todos os dados do aluno (agenda, métricas inseridas, mensagens do chat, conclusão de treinos) não se percam ao recarregar a página.
```

---

## 🛠️ Arquitetura Funcional Implementada nesta Plataforma

Para garantir a melhor experiência possível, a plataforma que criamos neste workspace possui as seguintes características:

1. **Tecnologias de Ponta**: React 19 + Tailwind CSS v4 para uma interface veloz e responsiva.
2. **Full-Stack Real com Gemini AI**: Conexão com o servidor Express (`/api/chat`) rodando localmente para fazer requisições seguras à API do Gemini (`gemini-3.5-flash`), permitindo que os alunos conversem em tempo real com uma representação inteligente do Personal Trainer Léo Silva.
3. **Persistência Total**: Todo o progresso do aluno, planos de treino criados, agendamentos marcados e histórico de conversas são mantidos no `localStorage` do navegador para simular um banco de dados real.
4. **Visual Atlético Premium**: Fundo escuro com acentuações em verde-limão elétrico, proporcionando um visual profissional, limpo e focado no alto rendimento.
