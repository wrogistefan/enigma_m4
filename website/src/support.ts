import type { Locale } from "./content";

export const supportLinks = [
  { label: "GitHub Sponsors", href: "https://github.com/sponsors/wrogistefan" },
  { label: "Ko-fi", href: "https://ko-fi.com/lukaszperek" },
  { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/lukaszperek" },
];

export const supportCopy: Record<
  Locale,
  { heading: string; body: string; external: string; link: string }
> = {
  en: {
    heading: "Support the project",
    body: "If Enigma is useful to you, you can voluntarily support the development of the simulator and educational articles. Thank you for helping the project grow.",
    external: "Support is handled by external services.",
    link: "Support Enigma",
  },
  pl: {
    heading: "Wesprzyj projekt",
    body: "Jeśli Enigma jest dla Ciebie przydatna, możesz dobrowolnie wesprzeć rozwój symulatora i artykułów edukacyjnych. Dziękuję za pomoc w rozwijaniu projektu.",
    external: "Wsparcie obsługują zewnętrzne serwisy.",
    link: "Wesprzyj Enigmę",
  },
  de: {
    heading: "Das Projekt unterstützen",
    body: "Wenn Enigma für Sie hilfreich ist, können Sie die Entwicklung des Simulators und der Lernartikel freiwillig unterstützen. Vielen Dank für Ihre Hilfe beim Ausbau des Projekts.",
    external: "Die Unterstützung wird über externe Dienste abgewickelt.",
    link: "Enigma unterstützen",
  },
  it: {
    heading: "Sostieni il progetto",
    body: "Se Enigma ti è utile, puoi sostenere volontariamente lo sviluppo del simulatore e degli articoli educativi. Grazie per il tuo aiuto nel far crescere il progetto.",
    external: "Il sostegno è gestito da servizi esterni.",
    link: "Sostieni Enigma",
  },
  ja: {
    heading: "プロジェクトを支援する",
    body: "Enigmaがお役に立てたなら、シミュレーターと学習記事の開発を任意でご支援いただけます。プロジェクトの成長へのご協力に感謝します。",
    external: "支援は外部サービスで受け付けています。",
    link: "Enigmaを支援",
  },
};
