# Loadout

App vitrine de Counter-Strike feito para o desafio técnico da Hotfy. Um quiz de 5 perguntas (as perguntas mudam conforme o que a pessoa quer ver) descobre o perfil do jogador e recomenda **skins** e/ou **periféricos**, com o item mais indicado em destaque. Cada item leva a um link externo de parceiro (Skinport e KaBuM!).

Stack: React Native + Expo (SDK 58) + TypeScript, Expo Router, AdMob, Firebase (push), SDK da Hotfy e Debug Console da Hotfy. Pacote Android: `com.hotfy.teste.david`.

## Fluxo do app

Splash → Onboarding (só na primeira vez, 3 telas) → Home (logo e botão "Responder quiz") → Quiz (5 perguntas, barra de progresso e botão voltar) → Resultado (lista ordenada, com destaque no mais indicado) → Detalhe (botão para o link externo). Quem já fez o quiz, ao tocar em "Responder quiz", vê a tela "Seu último resultado" (destaques, último resultado e refazer o quiz).

O onboarding visto e o último resultado ficam salvos no aparelho (AsyncStorage).

## Como rodar do zero

Requisitos: Node 20+, um celular Android e uma conta no [Expo](https://expo.dev).

O app usa módulos nativos (AdMob, push, SDK da Hotfy), então **não roda no Expo Go**. É preciso um build de desenvolvimento ou o build `preview`.

1. Instalar as dependências:

   ```bash
   npm install
   ```

2. Criar o arquivo `.env` a partir do exemplo e preencher a chave do SDK da Hotfy:

   ```bash
   cp .env.example .env
   ```

   | Variável | Para que serve |
   | --- | --- |
   | `ADMOB_ANDROID_APP_ID` | ID do app no AdMob (build nativo). Já vem com o ID de teste do Google. |
   | `EXPO_PUBLIC_ADMOB_APP_OPEN_ID` | Unidade do anúncio de abertura (ID de teste). |
   | `EXPO_PUBLIC_ADMOB_INTERSTITIAL_ID` | Unidade do interstitial (ID de teste). |
   | `EXPO_PUBLIC_ADMOB_BANNER_ID` | Unidade do banner (ID de teste). |
   | `EXPO_PUBLIC_HOTFY_API_KEY` | Chave do SDK da Hotfy. Privada, nunca vai para o Git. |
   | `EXPO_PUBLIC_DEBUG_CONSOLE` | `true` mostra o Debug Console flutuante. |

3. Colocar o `google-services.json` do projeto Firebase na raiz (necessário para a push; também fica fora do Git).

4. Gerar o build e instalar no celular:

   ```bash
   npx eas-cli@latest build --platform android --profile preview
   ```

   Para desenvolver com recarga automática, use o perfil `development` e depois `npx expo start --dev-client`.

No EAS, os segredos ficam como variáveis do projeto (não no `eas.json`):

```bash
npx eas-cli@latest env:set --name EXPO_PUBLIC_HOTFY_API_KEY --value <chave> --environment preview --environment development --visibility sensitive
npx eas-cli@latest env:set --name GOOGLE_SERVICES_JSON --type file --value ./google-services.json --environment preview --environment development --visibility sensitive
```

No navegador (`npx expo start --web`) dá para ver o fluxo, mas anúncios, push e SDK da Hotfy viram "não faz nada" (arquivos `.web.ts`).

## Estrutura

```
src/
  app/          telas (rotas do Expo Router)
  components/   componentes reaproveitáveis (cards, botões, banner, aviso de push)
  config/       leitura das variáveis de ambiente
  constants/    tema (cores, espaçamentos)
  data/         dados em TypeScript: quiz, onboarding e catálogo de 16 itens
  hooks/        useRecommendation
  providers/    AdsProvider (App Open e Interstitial)
  services/     recomendação, storage, anúncios, analytics, push e SDK da Hotfy
  types/        tipos compartilhados (sem `any`)
```

## Como a recomendação funciona

A primeira pergunta define o caminho do quiz: **skins** (estilo, lado, orçamento, visual), **periféricos** e **os dois** (estilo, uma pergunta de objetivo que muda conforme o estilo, como "Quer atirar mais rápido?" para Entry ou "Quer ouvir melhor os passos?" para Lurker, orçamento e visual). Em todos os caminhos são 5 perguntas. O quiz filtra o catálogo pelo tipo escolhido e soma pontos por item: estilo de jogo +3, lado +2, orçamento +3 (ou +1 na faixa vizinha), visual +2 e, nos periféricos, +10 se a categoria é a do objetivo escolhido (+4 em "os dois", para skins e periféricos aparecerem misturados). Só pontuam as perguntas que foram feitas. A lista é ordenada pela pontuação e o primeiro item é o destaque. O código está em `src/services/recommendation.ts`.

## Eventos enviados à Hotfy

| Evento | Quando |
| --- | --- |
| `Hotfy.screen` | A cada tela vista |
| `onboarding_started` / `onboarding_completed` | Início e fim do onboarding |
| `quiz_answered` | Cada resposta (pergunta, resposta e passo) |
| `result_shown` | Resultado exibido (item em destaque) |
| `external_link_clicked` | Clique no link externo (qual item e parceiro) |
| `push_opened` | App aberto por uma notificação |

A receita de banner e interstitial também é enviada (`trackAdImpression`).

## Anúncios (AdMob, IDs de teste)

- **App Open** na abertura do app. A logo fica 1,5 s na tela antes. Se o anúncio demorar mais de 4 s, o app segue sem ele.
- **Interstitial** entre telas, com limite: a cada 2 transições e no mínimo 30 s entre um e outro.
- **Banner** nas listas (tela do último resultado e Resultado).
- Qualquer falha de anúncio é ignorada: o app continua normal.

## Push (Firebase)

A permissão **não** é pedida ao abrir o app. No Resultado aparece um aviso "Quer receber avisos?" e só se a pessoa tocar em "Ativar avisos" o Android mostra o pedido oficial. A campanha envia `target_screen: item_detail` e `item_id`, e o toque abre o detalhe daquele item com o app aberto, em segundo plano ou fechado.

## Decisões

- **AdMob direto, SDK da Hotfy para o resto.** O Console da Hotfy respondeu `is_active: false` e sem unidades de anúncio cadastradas para este app, então o SDK roda com `ads: false` e os anúncios de teste vêm do AdMob. O SDK cuida de eventos, receita e push.
- **Receita do App Open não é enviada**, porque a biblioteca não expõe esse evento para o anúncio de abertura.
- **Fotos por URL remota.** Não há arte oficial da Valve no repositório; as imagens são carregadas de fontes públicas.
- **Preços** nos itens são faixas aproximadas, só para o filtro de orçamento.
- **Debug Console** ligado por variável de ambiente, para builds de teste.
- **Dados em TypeScript** (e não JSON) para o compilador checar os tipos do catálogo.
