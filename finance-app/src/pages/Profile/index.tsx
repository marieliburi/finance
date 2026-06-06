export function Profile() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">Perfil</h2>
      <p className="text-gray-400 text-sm mb-8">Gerencie suas informações pessoais</p>

      <div className="bg-white rounded-2xl border border-gray-100 p-8 max-w-xl">

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8 pb-8 border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-2xl font-bold">
            U
          </div>
          <div>
            <p className="text-gray-800 font-semibold text-lg">Usuário</p>
            <p className="text-gray-400 text-sm">usuario@email.com</p>
          </div>
        </div>

        {/* Campos em branco */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Nome</label>
            <div className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-300">
              Em breve...
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">E-mail</label>
            <div className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-300">
              Em breve...
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Senha</label>
            <div className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-300">
              Em breve...
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}