# Roadmap

Etapas propostas para o desenvolvimento do site. **Não há prazos definidos.** A ordem é uma proposta e pode ser alterada pela equipe.

Cada etapa só começa com aprovação. Ao concluir uma etapa, atualize este documento e [funcionalidades.md](funcionalidades.md).

**Legenda:** ✅ concluída · 🔄 em andamento · ⬜ não iniciada

---

## Etapa 0: Estrutura inicial ✅

- [x] Criar o projeto com React e Vite
- [x] Configurar rotas e páginas-modelo
- [x] Criar o cabeçalho com menu
- [x] Criar a primeira versão da página inicial

## Etapa 1: Documentação 🔄

- [x] Análise do repositório
- [x] Documentação inicial (`README.md`, `CLAUDE.md`, `docs/`)
- [ ] Revisão e aprovação da documentação pela equipe
- [ ] Respostas às questões abertas em [requisitos.md](requisitos.md#4-questões-que-precisam-de-aprovação)

## Etapa 2: Correções e base visual 🔄

Não depende de decisões de negócio, apenas de aprovação.

- [ ] Corrigir os erros de lint
- [x] Exibir o rodapé em todas as páginas (rodapé do Figma, renderizado no `App.jsx`)
- [x] Centralizar as variáveis de cor e aplicar a paleta do projeto (identidade visual)
- [x] Aplicar a tipografia (Montserrat e Public Sans)
- [x] Resolver o conflito de variáveis entre `index.css` e `Home.css`
- [x] Ajustar `index.html` (`lang="pt-BR"` e título do site)
- [ ] Fazer os botões da página inicial levarem às páginas certas
- [ ] Menu recolhível para celular (sugestão SF01). Hoje os botões quebram linha sem rolagem horizontal

## Etapa 3: Páginas de conteúdo ⬜

Depende do recebimento dos textos e das fotos.

- [ ] Sobre (RF04)
- [x] Atividades promovidas (RF05), conforme o protótipo do Figma
- [x] Galeria de registros (RF06), conforme o protótipo do Figma
- [x] Curiosidades (RF08), conforme o protótipo do Figma
- [ ] Página inicial com imagem de destaque e conteúdo confirmado (RF01)
- [ ] Rodapé com contatos oficiais confirmados (RF03; o layout já está pronto)

## Etapa 4: Definição da arquitetura de dados ⬜

- [ ] Decidir onde os dados dos formulários serão guardados (DP01)
- [ ] Definir campos e regras do agendamento (Q02)
- [ ] Definir o mascote e a regra de publicação dos saberes (Q03, Q04)
- [ ] Registrar as decisões em [decisoes-tecnicas.md](decisoes-tecnicas.md)

## Etapa 5: Formulários e saberes populares ⬜

Depende da Etapa 4.

- [x] Interface do formulário de agendamento (RF07)
- [ ] Envio e armazenamento dos dados do agendamento (depende de DP01)
- [ ] Coleta de saberes populares pelo mascote (RF09)
- [ ] Exposição dos saberes coletados (RF10)
- [ ] Validação, proteção contra spam e cuidados com dados pessoais (RNF-S04, RNF-S05)

## Etapa 6: Qualidade e publicação ⬜

- [ ] Revisão de acessibilidade (RNF-S02)
- [ ] Otimização de imagens e desempenho (RNF-S03)
- [ ] Testes automatizados (ferramenta a definir, DP04)
- [ ] Escolha da hospedagem e configuração da implantação (DP02)
- [ ] Integração contínua (lint e build a cada pull request), se aprovada

## Etapa 7: Melhorias futuras ⬜

Itens fora do escopo confirmado, a avaliar depois do lançamento:

- Área administrativa (SF03)
- Confirmação de agendamento por e-mail (SF04)
- Chatbot (finalidade a definir)
