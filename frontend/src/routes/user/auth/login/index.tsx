
import { createSignal } from "solid-js";
import { User } from "../../../../types/user";
import { loginStore } from "../../../../api/users/post";
import { AuthForm } from "../../../../components/authForm";
import { saveAuthSession } from "../../../../helpers/localStorage";

export default function LoginPage() {
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  const [currentUser, setCurrentUser] = createSignal<User | null>(null);

  const handleLogin = async ({ username, password }: { username: string; password: string }) => {
    setLoading(true);
    setError(null);

    try {
      const user = await loginStore(username, password);
      setCurrentUser(user.user);
      saveAuthSession(user);

      // Lanjutkan redirect ke dashboard jika perlu
      setTimeout(() => {

        window.location.href = "/user"
      }, 2000)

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
