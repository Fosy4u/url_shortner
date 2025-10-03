 const isValidUrl = (url: string): boolean => {
    // Use the URL constructor for validation
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
export { isValidUrl };
