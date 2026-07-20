export const formatUrl = (url: string): string => {
  if (
    url.startsWith("http") ||
    url.startsWith("#") ||
    url.startsWith("mailto:") ||
    url.startsWith("tel:")
  ) {
    return url;
  }
  return `https://${url}`;
};
