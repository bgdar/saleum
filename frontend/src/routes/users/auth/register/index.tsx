
import { createSignal } from "solid-js";
import { registerStore } from "../../../../api/users/auth";
import { User } from "../../../../types/user";
import { AuthForm } from "../../../../components/authForm";

export default function RegisterPage() {
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);

  const handleRegister = async (data: {
    username: string;
    password: string;
    storeName?: string;
  }) => {
    setLoading(true);
    setError(null);

    try {
      const user: User = await registerStore(
        data.username,
        data.password,
        data.storeName || ""
      );
      console.log("Registrasi berhasil:", user);
      // Lanjutkan redirect ke halaman login atau dashboard
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat mendaftar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main class="min-h-screen flex flex-col items-center justify-center p-4 bg-main">
      <AuthForm
        currentObjeck="user"
        mode="register"
        onSubmit={handleRegister}
        isLoading={loading()}
        errorMessage={error()}
      />
    </main>
  );
}
