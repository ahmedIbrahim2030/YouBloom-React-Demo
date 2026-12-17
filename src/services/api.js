const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(signal) {
  const response = await fetch(`${API_BASE_URL}/users`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch users (status: ${response.status})`);
  }

  return response.json();
}

export async function fetchUserById(id, signal) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("User not found.");
    }
    throw new Error(
      `Failed to fetch user details (status: ${response.status})`,
    );
  }

  return response.json();
}
