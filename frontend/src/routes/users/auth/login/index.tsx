
import { createSignal } from "solid-js";
import { User } from "../../../../types/user";
import { AuthForm } from "../../../../components/authForm";
import { loginStore } from "../../../../api/users/auth";

export default function LoginPage() {
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  const [currentUser, setCurrentUser] = createSignal<User | null>(null);

  const handleLogin = async ({ username, password }: { username: string; password: string }) => {
    setLoading(true);
    setError(null);

    try {
      const user = await loginStore(username, password);
      setCurrentUser(user);
      console.log("Login berhasil:", user);
      // Lanjutkan redirect ke dashboard jika perlu
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main class="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <AuthForm
        mode="login"
        currentObjeck="user"
        onSubmit={handleLogin}
        isLoading={loading()}
        errorMessage={error()}
      />
    </main>
  );
}
