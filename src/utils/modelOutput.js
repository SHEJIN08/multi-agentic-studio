export function getText(response) {
  if (typeof response.content === "string") {
    return response.content;
  }

  if (Array.isArray(response.content)) {
    return response.content
      .map((item) => item.text || "")
      .join("\n");
  }

  return String(response.content);
}