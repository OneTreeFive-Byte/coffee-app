import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    --cc-brown: #6f4e37;
    --cc-brown-dark: #4a3b2f;
    --cc-cream: #fffaf3;
    --cc-accent: #f4a940;
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    background: var(--cc-cream);
    color: var(--cc-brown-dark);
  }

  .btn-cafe {
    background-color: var(--cc-brown);
    border-color: var(--cc-brown);
    color: #fff;
  }
  .btn-cafe:hover,
  .btn-cafe:focus {
    background-color: #5a3d2b;
    border-color: #5a3d2b;
    color: #fff;
  }
`;