import { AuthResponse, User } from "../../types/user";

export async function loginStore(
  username: string,
  password: string,
): Promise<AuthResponse> {
  const response = await fetch("/api/user/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const result = await response.json();

  console.info("return form serve login : ",result);

  if (!response.ok) {
    throw new Error(result.error || "Gagal login");
  }

  return {
    user: result.data as User,
    token: result.token,
    expires: result.expires,
    message: result.message,
  };
}
export async function registerStore(
  username: string,
  password: string,
  storeName: string,
): Promise<AuthResponse> {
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

  return {
    user: result.data as User,
    token: result.token,
    expires: result.expires,
    message: result.message,
  };
}

export const handleLoginUser = async (data: {
  username: string;
  storeName?: string;
}) => {
  await fetch("api/user/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};
