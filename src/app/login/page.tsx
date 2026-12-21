import { login } from "@/lib/actions";

export default function LoginPage({ searchParams }: { searchParams: { e?: string } }) {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <form action={login} className="card w-full max-w-sm space-y-5 shadow-card">
        <div className="text-center space-y-2">
          <div className="mx-auto grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-brand to-brand2 text-white text-xl shadow-glow">₢</div>
          <div>
            <h1 className="text-xl font-semibold">Controle de Gastos</h1>
            <p className="text-mut text-sm">Direct Response — acesso restrito</p>
          </div>
        </div>
        {searchParams?.e && (
          <p className="text-neg text-sm text-center bg-neg/10 border border-neg/30 rounded-xl py-2">
            Usuário ou senha inválidos.
          </p>
        )}
        <div className="space-y-3">
          <div>
            <label className="label">Usuário</label>
            <input name="user" className="input" autoComplete="username" autoFocus />
          </div>
          <div>
            <label className="label">Senha</label>
            <input name="pass" type="password" className="input" autoComplete="current-password" />
          </div>
        </div>
        <button className="btn w-full" type="submit">Entrar</button>
      </form>
    </main>
  );
}
