# Loadout — desafio técnico Hotfy

Leia também `AGENTS.md` (regras do Expo para este projeto).

## O que é
App vitrine de Counter-Strike: um quiz descobre o perfil do jogador e recomenda
skins e/ou periféricos, com o item mais indicado em destaque. Cada item leva a um
link externo de parceiro. A receita vem dos anúncios (AdMob, IDs de teste).
Entrega: segunda-feira, 21/12/2026.

## Como trabalhamos
- O Claude escreve o código **em etapas** e **explica** cada parte; pergunta antes de decidir.
- Uma pergunta por vez, não várias de uma vez.
- O David faz manualmente, com ajuda passo a passo: Firebase, builds no EAS,
  commits (com as próprias palavras), repositório no GitHub e testes no celular.
- O Claude **não faz commits**.

## Ordem das etapas
1. Tema, dados (JSON) e quiz
2. Estrutura de pastas e navegação (Expo Router, rotas em `src/app/`)
3. Telas e fluxo completo, com persistência (onboarding visto e último resultado)
4. Anúncios (App Open, Interstitial com intervalo, Banner nas listas)
5. Firebase + push com deep link para um item
6. SDK Hotfy (`@hotfyllc/sdk`), eventos e Debug Console (`@hotfyllc/debug-console-rn`)
7. Build no EAS, README e entrega

## Quiz (rascunho da etapa 1)
1. O que você quer ver? Skins / Periféricos / Os dois → filtro
2. Estilo de jogo: Entry / Lurker / AWPer / IGL ou suporte
3. Lado: TR / CT / Tanto faz
4. Orçamento: até R$ 100 / R$ 100–500 / acima de R$ 500
5. Visual: Chamativo / Escuro e discreto / Clássico

Pontuação: filtra pelo tipo, soma pontos por tag compatível, ordena; o primeiro é o destaque.
Dados: ~16 itens (8 skins, 8 periféricos), suficientes para qualquer combinação.

## Regras do desafio
- TypeScript sem `any`; pastas por responsabilidade (telas, componentes, serviços, dados).
- Chaves e IDs em variáveis de ambiente (`.env` fora do Git, `.env.example` sem valores).
- Pacote Android: `com.hotfy.teste.david`.
- Sem artes oficiais da Valve; sem sites de abrir caixa.
