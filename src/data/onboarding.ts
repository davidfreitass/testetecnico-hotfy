export type OnboardingSlide = {
  title: string;
  text: string;
};

// Os 3 slides de apresentação (o PDF pede de 2 a 3).
export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    title: 'Monte o seu loadout',
    text: 'Skins e periféricos de Counter-Strike escolhidos para o seu jeito de jogar.',
  },
  {
    title: 'Responda 5 perguntas',
    text: 'Conte seu estilo, seu lado favorito, seu orçamento e o visual que você curte.',
  },
  {
    title: 'Veja o que combina com você',
    text: 'Mostramos a melhor opção em destaque e levamos você até a loja do parceiro.',
  },
];
