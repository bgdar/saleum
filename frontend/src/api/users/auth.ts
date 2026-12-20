import { User } from "../../types/user";

export async function loginStore(
  username: string,
  password: string,
): Promise<User> {
  const response = await fetch("/api/user/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Gagal login");
  }

  return result.data as User;
}
export async function registerStore(
  username: string,
  password: string,
  storeName: string,
): Promise<User> {
  const response = await fetch("/api/user/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password, storeName }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Gagal mendaftarkan toko");
  }

  return result.data as User;
}
