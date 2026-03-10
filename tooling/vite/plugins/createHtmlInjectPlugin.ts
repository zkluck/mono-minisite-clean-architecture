import type { Plugin } from "vite";
import type { ToolchainConfig } from "../loadToolchainConfig";

export function createHtmlInjectPlugin(config: ToolchainConfig): Plugin {
  return {
    name: "mono-html-inject",
    transformIndexHtml(html) {
      let nextHtml = html;

      nextHtml = upsertTag(
        nextHtml,
        /<title>.*?<\/title>/s,
        `<title>${escapeHtml(config.html.title)}</title>`,
        "</head>"
      );
      nextHtml = upsertTag(
        nextHtml,
        /<meta\s+name="keywords"[^>]*>/i,
        `<meta name="keywords" content="${escapeAttribute(config.html.keywords)}" />`,
        "</head>"
      );
      nextHtml = upsertTag(
        nextHtml,
        /<meta\s+name="description"[^>]*>/i,
        `<meta name="description" content="${escapeAttribute(config.html.description)}" />`,
        "</head>"
      );

      if (config.html.icon) {
        nextHtml = upsertTag(
          nextHtml,
          /<link\s+rel="icon"[^>]*>/i,
          `<link rel="icon" href="${escapeAttribute(config.html.icon)}" />`,
          "</head>"
        );
      }

      const pageConfigScript = `<script>window.blzPageConfig = ${JSON.stringify(
        config.html.pageConfig
      )};</script>`;

      nextHtml = upsertTag(
        nextHtml,
        /<script>\s*window\.blzPageConfig\s*=.*?<\/script>/s,
        pageConfigScript,
        "</head>"
      );

      return nextHtml;
    },
  };
}

function upsertTag(
  html: string,
  pattern: RegExp,
  replacement: string,
  insertBefore: string
) {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }

  return html.replace(insertBefore, `${replacement}\n${insertBefore}`);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttribute(value: string) {
  return value.replaceAll('"', "&quot;");
}
