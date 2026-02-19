const BASE_URL = "http://localhost:8080/api";

export const testConnection = async () => {
  try {
    const res = await fetch(`${BASE_URL}/test`);
    if (!res.ok) throw new Error("Failed to connect backend");
    return await res.text();
  } catch (err) {
    console.error(err);
    return "Error connecting to backend";
  }
};
