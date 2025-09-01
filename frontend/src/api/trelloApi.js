// api/trelloApi.js
export const getTrelloImages = async () => {
  const response = await fetch('/api/Materials/images');
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
};

export const checkHealth = async () => {
  try {
    const response = await fetch('/api/Materials/health');
    const data = await response.json();
    return data.status || "Unknown";
  } catch {
    return "Unhealthy";
  }
};