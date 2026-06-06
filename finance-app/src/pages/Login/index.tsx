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
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

export function Login() {
  const [isLogin, setIsLogin] = useState(true);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl min-h-[520px] flex overflow-hidden relative">

        {/* ===== PAINEL ESQUERDO — LOGIN ===== */}
        <div
          className={`w-1/2 p-10 flex flex-col justify-center transition-all duration-500 ease-in-out absolute inset-y-0 left-0
            ${isLogin ? "opacity-100 translate-x-0 z-10" : "opacity-0 -translate-x-full z-0 pointer-events-none"}`}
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
              <input
                type="password"
                placeholder="••••••••"
                {...loginForm.register("password")}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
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
            <button
              onClick={() => setIsLogin(false)}
              className="text-green-600 font-semibold hover:underline"
            >
              Criar conta
            </button>
          </p>
        </div>

        {/* ===== PAINEL DIREITO — REGISTRO ===== */}
        <div
          className={`w-1/2 p-10 flex flex-col justify-center transition-all duration-500 ease-in-out absolute inset-y-0 right-0
            ${!isLogin ? "opacity-100 translate-x-0 z-10" : "opacity-0 translate-x-full z-0 pointer-events-none"}`}
        >
          <h1 className="text-3xl font-bold text-green-600 mb-1">Finance</h1>
          <p className="text-gray-400 text-sm mb-8">Crie sua conta gratuitamente</p>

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
              <input
                type="password"
                placeholder="••••••••"
                {...registerForm.register("password")}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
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

          <p className="text-center text-xs text-gray-400 mt-6">
            Já tem conta?{" "}
            <button
              onClick={() => setIsLogin(true)}
              className="text-green-600 font-semibold hover:underline"
            >
              Entrar
            </button>
          </p>
        </div>

        {/* ===== PAINEL DECORATIVO VERDE ===== */}
        <div
          className={`w-1/2 bg-green-600 flex flex-col items-center justify-center p-10 text-white transition-all duration-500 ease-in-out absolute inset-y-0
            ${isLogin ? "right-0 rounded-r-3xl" : "left-0 rounded-l-3xl"}`}
        >
          {isLogin ? (
            <>
              <div className="text-6xl mb-4">💰</div>
              <h2 className="text-2xl font-bold mb-2">Novo por aqui?</h2>
              <p className="text-green-100 text-sm text-center">
                Crie sua conta e comece a controlar suas finanças de forma simples e eficiente.
              </p>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">📊</div>
              <h2 className="text-2xl font-bold mb-2">Já tem conta?</h2>
              <p className="text-green-100 text-sm text-center">
                Entre e continue gerenciando suas receitas, despesas e metas financeiras.
              </p>
            </>
          )}
        </div>

      </div>
    </div>
  );
}