import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import type { LoginForm, RegisterForm } from "../../types/auth";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Mínimo 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z
    .string()
    .min(8, "Mínimo 8 caracteres")
    .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula")
    .regex(/[0-9]/, "Deve conter pelo menos um número")
    .regex(/[^a-zA-Z0-9]/, "Deve conter pelo menos um caractere especial"),
});

// Ícone de carteira — painel Login
function IconWallet() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-white/80 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5zm0 0H16a2 2 0 000 4h5" />
    </svg>
  );
}

// Ícone de gráfico — painel Registro
function IconChart() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-white/80 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  );
}

// Ícone olho aberto
function IconEyeOpen() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

// Ícone olho fechado
function IconEyeOff() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  );
}

// Calcula força da senha
function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Fraca", color: "bg-red-400" };
  if (score === 2) return { score, label: "Média", color: "bg-amber-400" };
  if (score === 3) return { score, label: "Boa", color: "bg-blue-400" };
  return { score, label: "Forte", color: "bg-green-500" };
}

export function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [registerPassword, setRegisterPassword] = useState("");
  const navigate = useNavigate();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  function onLogin(data: LoginForm) {
    console.log("Login:", data);
    navigate("/dashboard");
  }

  function onRegister(data: RegisterForm) {
    console.log("Register:", data);
    setIsLogin(true);
  }

  const strength = getPasswordStrength(registerPassword);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl min-h-[520px] flex overflow-hidden relative">

        {/* ===== PAINEL ESQUERDO — LOGIN ===== */}
        <div
          className={`w-1/2 p-10 flex flex-col justify-center absolute inset-y-0 left-0
            transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]
            ${isLogin ? "opacity-100 translate-x-0 z-10" : "opacity-0 -translate-x-8 z-0 pointer-events-none"}`}
        >
          <h1 className="text-3xl font-bold text-green-600 mb-1">Finance</h1>
          <p className="text-gray-400 text-sm mb-8">Bem-vindo de volta!</p>

          <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                {...loginForm.register("email")}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
              {loginForm.formState.errors.email && (
                <p className="text-red-400 text-xs mt-1">{loginForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Senha</label>
              <div className="relative">
                <input
                  type={showLoginPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...loginForm.register("password")}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showLoginPassword ? <IconEyeOff /> : <IconEyeOpen />}
                </button>
              </div>
              {loginForm.formState.errors.password && (
                <p className="text-red-400 text-xs mt-1">{loginForm.formState.errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              Entrar
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            Não tem conta?{" "}
            <button onClick={() => setIsLogin(false)} className="text-green-600 font-semibold hover:underline">
              Criar conta
            </button>
          </p>
        </div>

        {/* ===== PAINEL DIREITO — REGISTRO ===== */}
        <div
          className={`w-1/2 p-10 flex flex-col justify-center absolute inset-y-0 right-0
            transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]
            ${!isLogin ? "opacity-100 translate-x-0 z-10" : "opacity-0 translate-x-8 z-0 pointer-events-none"}`}
        >
          <h1 className="text-3xl font-bold text-green-600 mb-1">Finance</h1>
          <p className="text-gray-400 text-sm mb-6">Crie sua conta gratuitamente</p>

          <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Nome</label>
              <input
                type="text"
                placeholder="Seu nome completo"
                {...registerForm.register("name")}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
              {registerForm.formState.errors.name && (
                <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                {...registerForm.register("email")}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
              {registerForm.formState.errors.email && (
                <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Senha</label>
              <div className="relative">
                <input
                  type={showRegisterPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...registerForm.register("password")}
                  onChange={(e) => {
                    registerForm.register("password").onChange(e);
                    setRegisterPassword(e.target.value);
                  }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showRegisterPassword ? <IconEyeOff /> : <IconEyeOpen />}
                </button>
              </div>

              {/* Barra de força da senha */}
              {registerPassword.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength.score ? strength.color : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">
                    Força:{" "}
                    <span className={`font-medium ${
                      strength.score <= 1 ? "text-red-400" :
                      strength.score === 2 ? "text-amber-400" :
                      strength.score === 3 ? "text-blue-400" : "text-green-500"
                    }`}>
                      {strength.label}
                    </span>
                    {" "}— use maiúsculas, números e caracteres especiais
                  </p>
                </div>
              )}

              {registerForm.formState.errors.password && (
                <p className="text-red-400 text-xs mt-1">{registerForm.formState.errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              Criar conta
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            Já tem conta?{" "}
            <button onClick={() => setIsLogin(true)} className="text-green-600 font-semibold hover:underline">
              Entrar
            </button>
          </p>
        </div>

        {/* ===== PAINEL DECORATIVO VERDE ===== */}
        <div
          className={`w-1/2 bg-green-600 flex flex-col items-center justify-center p-10 text-white
            transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] absolute inset-y-0
            ${isLogin ? "right-0 rounded-r-3xl" : "left-0 rounded-l-3xl"}`}
        >
          <div className={`flex flex-col items-center text-center ${isLogin ? "block" : "hidden"}`}>
            <IconWallet />
            <h2 className="text-2xl font-bold mb-2">Novo por aqui?</h2>
            <p className="text-green-100 text-sm">
              Crie sua conta e comece a controlar suas finanças de forma simples e eficiente.
            </p>
          </div>

          <div className={`flex flex-col items-center text-center ${!isLogin ? "block" : "hidden"}`}>
            <IconChart />
            <h2 className="text-2xl font-bold mb-2">Já tem conta?</h2>
            <p className="text-green-100 text-sm">
              Entre e continue gerenciando suas receitas, despesas e metas financeiras.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}