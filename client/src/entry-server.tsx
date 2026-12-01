/**
 * Server entry point for build-time static prerendering.
 *
 * We use a lightweight custom React `renderToString` + wouter `<Router ssrPath>`
 * prerenderer instead of `vite-react-ssg` (which pulls in react-router).
 */
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export function render(url: string): string {
  return renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>,
  );
}
