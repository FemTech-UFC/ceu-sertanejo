# Requisitos

Este documento separa:

1. **Requisitos confirmados:** vêm do documento "Informações Importantes" (PDF do projeto).
2. **Sugestões:** propostas técnicas ou de qualidade que ainda **não foram aprovadas**.
3. **Questões que precisam de aprovação:** informações ou decisões sem as quais não dá para implementar alguns requisitos.

## Classificação de prioridade

As prioridades abaixo são uma **proposta de organização** e precisam ser validadas pela equipe.

| Prioridade | Significado |
|---|---|
| **Essencial** | Faz parte do escopo confirmado no PDF |
| **Futura** | Não consta no PDF. Melhoria a avaliar depois do essencial |

Dentro dos essenciais, há os que **dependem de decisão** (marcados ⚠️), porque precisam de definições ainda abertas, como onde guardar os dados enviados por formulário.

---

## 1. Requisitos funcionais confirmados

| ID | Requisito | Prioridade | Dependência | Situação no código |
|---|---|---|---|---|
| RF01 | Página inicial com apresentação do projeto, imagem de destaque e atalhos de navegação | Essencial | Imagem e textos reais | Parcial |
| RF02 | Menu com Sobre, Atividades promovidas, Galeria de registros, Agendamento e Curiosidades | Essencial | — | Implementado (o menu também inclui "Home") |
| RF03 | Rodapé com informações de contato | Essencial | Contatos reais (Q09) | Implementado conforme o Figma; contatos a confirmar |
| RF04 | Página Sobre com a história do projeto | Essencial | Texto da história | Parcial (conteúdo provisório) |
| RF05 | Página de Atividades promovidas | Essencial | Fotos de cada atividade | Implementado conforme o Figma (fotos das atividades a definir) |
| RF06 | Galeria de registros fotográficos das atividades ("exposição das iniciativas por meio de fotos") | Essencial | Fotos e autorização de uso (confirmada pela equipe) | Implementado (página Galeria) |
| RF07 | Formulário de agendamento de visitas | Essencial ⚠️ | Destino dos dados (Q01) | Interface implementada; envio dos dados pendente |
| RF08 | Página de Curiosidades com informações técnicas | Essencial | Conteúdo | Implementado conforme o Figma |
| RF09 | Coleta de saberes populares por meio de um formulário ligado ao mascote | Essencial ⚠️ | Mascote, campos, armazenamento, moderação | Não implementado (não há rota) |
| RF10 | Exposição dos saberes populares coletados | Essencial ⚠️ | Depende do RF09 e da regra de publicação | Não implementado |

## 2. Requisitos não funcionais

Nenhum requisito não funcional foi definido formalmente. Os itens abaixo são **sugestões**.

| ID | Sugestão | Motivo |
|---|---|---|
| RNF-S01 | Layout responsivo (celular, tablet, desktop) | Facilitar o acesso pelo celular; a Home já tem um ponto de quebra em 768px |
| RNF-S02 | Acessibilidade (contraste, navegação por teclado, textos alternativos em imagens, `lang="pt-BR"`) | Site público e institucional |
| RNF-S03 | Imagens otimizadas para a galeria | A galeria será a parte mais pesada do site |
| RNF-S04 | Proteção contra spam nos formulários | RF07 e RF09 recebem dados de qualquer visitante |
| RNF-S05 | Tratamento de dados pessoais conforme a LGPD | Formulários podem coletar nome, contato e outros dados |
| RNF-S06 | Aplicar a paleta como variáveis CSS centralizadas | ✅ Feito na etapa de identidade visual (DT08) |

## 3. Sugestões funcionais (futuras, não aprovadas)

| ID | Sugestão | Observação |
|---|---|---|
| SF01 | Menu adaptado para celular (menu "hambúrguer") | Hoje o menu tem 6 botões em linha |
| SF02 | Moderação dos saberes antes da publicação | Depende da resposta à questão Q04 |
| SF03 | Área administrativa para gerenciar agendamentos, fotos e saberes | Só faz sentido se for adotado um backend |
| SF04 | Confirmação de agendamento por e-mail | Depende do destino dos dados do RF07 |
| SF05 | Página 404 para rotas inexistentes | Hoje uma rota desconhecida mostra apenas o cabeçalho |

## 4. Questões que precisam de aprovação

| ID | Questão | Afeta |
|---|---|---|
| Q01 | Para onde vão os dados dos formulários (backend próprio, serviço externo, planilha, e-mail)? | RF07, RF09, RF10 |
| Q02 | ~~Quais campos tem o formulário de agendamento?~~ Definidos na página de Agendamento. Ainda a definir: limite de vagas, datas e horários disponíveis | RF07 |
| Q03 | Quem é o mascote (nome, imagem) e como ele aparece? O componente `Chatbot` vazio tem relação com ele? | RF09 |
| Q04 | Os saberes enviados são publicados automaticamente ou passam por aprovação? | RF09, RF10 |
| Q05 | Em que lugar da navegação ficam os saberes populares (item próprio no menu, dentro de outra página)? | RF02, RF09, RF10 |
| Q06 | Qual a ordem oficial do menu? O PDF não inclui "Home"; o código inclui | RF02 |
| Q07 | ~~A paleta provisória será mantida?~~ Respondida: paleta de 4 cores definida (DT08) | Interface |
| Q08 | Onde o site será hospedado? | Implantação |
| Q09 | Quais são os contatos oficiais (e-mail, redes sociais)? | RF03 |
| Q10 | Os depoimentos da página inicial são reais? A seção será mantida? | RF01 |
| Q11 | ~~O site terá modo escuro?~~ Respondida: o site é sempre escuro (DT10) | Interface |
