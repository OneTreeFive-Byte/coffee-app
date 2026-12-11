import { Helmet } from "react-helmet-async";

export default function SEO({ title, description }) {
  const fullTitle = title ? `${title} | Cafe Chévere` : "Cafe Chévere";
  const desc =
    description ||
    "Café de especialidad, pastelería casera y buena onda todo el día.";
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
    </Helmet>
  );
}