const API_URL = "https://jsonplaceholder.typicode.com/users";
async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = new Error(`Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}
export const contactsApi = {
  list: () => request(API_URL),
  create: (contact) =>
    request(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    }),
  update: (id, contact) =>
    request(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    }),
  remove: (id) => request(`${API_URL}/${id}`, { method: "DELETE" }),
};
