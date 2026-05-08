export function LocalizedText({
  en,
  ru,
}: {
  en: string;
  ru: string;
}) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-ru">{ru}</span>
    </>
  );
}
