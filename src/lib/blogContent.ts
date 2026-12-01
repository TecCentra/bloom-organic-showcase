// const allowedTags = new Set([
//   "a",
//   "b",
//   "blockquote",
//   "br",
//   "div",
//   "em",
//   "h1",
//   "h2",
//   "h3",
//   "h4",
//   "hr",
//   "i",
//   "li",
//   "ol",
//   "p",
//   "span",
//   "strong",
//   "u",
//   "ul",
// ]);

// const removedTags = new Set(["iframe", "math", "object", "script", "style", "svg", "template"]);
// const alignments = new Set(["left", "center", "right", "justify"]);

// const isBoldFontWeight = (fontWeight: string): boolean =>
//   /^(bold|bolder|[6-9]00)$/i.test(fontWeight.trim());

// const isSafeLink = (href: string): boolean => {
//   const trimmedHref = href.trim();
//   if (/^(https?:|mailto:|tel:)/i.test(trimmedHref)) return true;
//   return /^(#|\/|\.\/|\.\.\/)/.test(trimmedHref) && !trimmedHref.startsWith("//");
// };

// const sanitizeNode = (node: Node, output: HTMLElement): void => {
//   if (node.nodeType === Node.TEXT_NODE) {
//     output.appendChild(document.createTextNode(node.textContent || ""));
//     return;
//   }
//   if (!(node instanceof Element)) return;

//   const tagName = node.tagName.toLowerCase();
//   if (removedTags.has(tagName)) return;

//   if (!allowedTags.has(tagName)) {
//     node.childNodes.forEach((child) => sanitizeNode(child, output));
//     return;
//   }

//   const isBold = tagName === "b" || tagName === "strong" ||
//     (tagName === "span" && isBoldFontWeight(node.style.fontWeight));
//   const cleanElement = document.createElement(isBold ? "strong" : tagName);
//   if (tagName === "a") {
//     const href = node.getAttribute("href");
//     if (href && isSafeLink(href)) {
//       cleanElement.setAttribute("href", href);
//       cleanElement.setAttribute("rel", "noopener noreferrer");
//     }
//   }

//   const alignment = node.style.textAlign.toLowerCase();
//   if (alignments.has(alignment)) {
//     cleanElement.style.textAlign = alignment;
//   }

//   node.childNodes.forEach((child) => sanitizeNode(child, cleanElement));
//   output.appendChild(cleanElement);
// };

// export const sanitizeBlogHtml = (content: string): string => {
//   const trimmedContent = content.trim();
//   if (!trimmedContent) return "";

//   const parsed = new DOMParser().parseFromString(trimmedContent, "text/html");
//   const sanitized = document.createElement("div");
//   const hasHtml = /<\/?[a-z][^>]*>/i.test(trimmedContent);

//   if (hasHtml) {
//     parsed.body.childNodes.forEach((child) => sanitizeNode(child, sanitized));
//     return sanitized.innerHTML;
//   }

//   trimmedContent.split(/\r?\n\s*\r?\n/).forEach((paragraph) => {
//     const text = paragraph.trim();
//     if (!text) return;
//     const element = document.createElement("p");
//     text.split(/\r?\n/).forEach((line, index) => {
//       if (index > 0) element.appendChild(document.createElement("br"));
//       element.appendChild(document.createTextNode(line));
//     });
//     sanitized.appendChild(element);
//   });
//   return sanitized.innerHTML;
// };

// export const blogContentToText = (content: string): string =>
//   new DOMParser().parseFromString(sanitizeBlogHtml(content), "text/html").body.textContent?.trim() || "";

const allowedTags = new Set([
  "a",
  "b",
  "blockquote",
  "br",
  "div",
  "em",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "img",
  "li",
  "ol",
  "p",
  "span",
  "strong",
  "u",
  "ul",
]);

const removedTags = new Set(["iframe", "math", "object", "script", "style", "svg", "template"]);
const alignments = new Set(["left", "center", "right", "justify"]);

const isBoldFontWeight = (fontWeight: string): boolean =>
  /^(bold|bolder|[6-9]00)$/i.test(fontWeight.trim());

const isSafeLink = (href: string): boolean => {
  const trimmedHref = href.trim();
  if (/^(https?:|mailto:|tel:)/i.test(trimmedHref)) return true;
  return /^(#|\/|\.\/|\.\.\/)/.test(trimmedHref) && !trimmedHref.startsWith("//");
};

/*
 * Image sources:
 * - http(s) URLs (images already uploaded to storage)
 * - site-relative paths
 * - base64 raster images (png/jpeg/gif/webp) pasted into the editor;
 *   the backend uploads these to storage and swaps in the URL on save.
 * SVG data URIs are rejected because they can carry scripts.
 */
const isSafeImageSrc = (src: string): boolean => {
  const trimmedSrc = src.trim();
  if (/^https?:\/\//i.test(trimmedSrc)) return true;
  if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(trimmedSrc)) return true;
  return /^(\/|\.\/|\.\.\/)/.test(trimmedSrc) && !trimmedSrc.startsWith("//");
};

const isSizeValue = (value: string): boolean => /^\d{1,5}$/.test(value.trim());

const sanitizeImage = (node: Element, output: HTMLElement): void => {
  const src = node.getAttribute("src");
  if (!src || !isSafeImageSrc(src)) return;

  const img = document.createElement("img");
  img.setAttribute("src", src.trim());
  img.setAttribute("alt", (node.getAttribute("alt") || "").trim());
  img.setAttribute("loading", "lazy");

  const title = node.getAttribute("title");
  if (title) img.setAttribute("title", title.trim());

  const width = node.getAttribute("width");
  if (width && isSizeValue(width)) img.setAttribute("width", width.trim());

  const height = node.getAttribute("height");
  if (height && isSizeValue(height)) img.setAttribute("height", height.trim());

  output.appendChild(img);
};

const sanitizeNode = (node: Node, output: HTMLElement): void => {
  if (node.nodeType === Node.TEXT_NODE) {
    output.appendChild(document.createTextNode(node.textContent || ""));
    return;
  }
  if (!(node instanceof Element)) return;

  const tagName = node.tagName.toLowerCase();
  if (removedTags.has(tagName)) return;

  if (tagName === "img") {
    sanitizeImage(node, output);
    return;
  }

  if (!allowedTags.has(tagName)) {
    node.childNodes.forEach((child) => sanitizeNode(child, output));
    return;
  }

  const isBold =
    tagName === "b" ||
    tagName === "strong" ||
    (tagName === "span" && isBoldFontWeight((node as HTMLElement).style.fontWeight));
  const cleanElement = document.createElement(isBold ? "strong" : tagName);

  if (tagName === "a") {
    const href = node.getAttribute("href");
    if (href && isSafeLink(href)) {
      cleanElement.setAttribute("href", href);
      cleanElement.setAttribute("rel", "noopener noreferrer");
    }
  }

  const alignment = ((node as HTMLElement).style?.textAlign || "").toLowerCase();
  if (alignments.has(alignment)) {
    cleanElement.style.textAlign = alignment;
  }

  node.childNodes.forEach((child) => sanitizeNode(child, cleanElement));
  output.appendChild(cleanElement);
};

export const sanitizeBlogHtml = (content: string): string => {
  const trimmedContent = content.trim();
  if (!trimmedContent) return "";

  const parsed = new DOMParser().parseFromString(trimmedContent, "text/html");
  const sanitized = document.createElement("div");
  const hasHtml = /<\/?[a-z][^>]*>/i.test(trimmedContent);

  if (hasHtml) {
    parsed.body.childNodes.forEach((child) => sanitizeNode(child, sanitized));
    return sanitized.innerHTML;
  }

  trimmedContent.split(/\r?\n\s*\r?\n/).forEach((paragraph) => {
    const text = paragraph.trim();
    if (!text) return;
    const element = document.createElement("p");
    text.split(/\r?\n/).forEach((line, index) => {
      if (index > 0) element.appendChild(document.createElement("br"));
      element.appendChild(document.createTextNode(line));
    });
    sanitized.appendChild(element);
  });
  return sanitized.innerHTML;
};

export const blogContentToText = (content: string): string =>
  new DOMParser().parseFromString(sanitizeBlogHtml(content), "text/html").body.textContent?.trim() || "";