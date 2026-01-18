export default function ComunidadPage() {
  const posts = [
    {
      id: 1,
      usuario: "fit_master",
      foto: "👤",
      texto: "Completé mi primera rutina de 30 días! 💪 #fitness #logro",
      likes: 42,
      comentarios: 8,
      imagen: "🏋️‍♂️",
    },
    {
      id: 2,
      usuario: "gym_lover",
      foto: "👤",
      texto: "Nuevo récord personal en press de banca: 120kg! 🔥",
      likes: 67,
      comentarios: 12,
      imagen: "💪",
    },
    {
      id: 3,
      usuario: "pro_trainer",
      foto: "👤",
      texto: "Tip del día: La respiración correcta en sentadillas es clave. Inspira bajando, espira subiendo. ¿Qué ejercicios les cuesta más trabajo?",
      likes: 89,
      comentarios: 15,
    },
  ];

  return (
    <div className="py-12 px-4 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl">
              👤
            </div>
            <input
              type="text"
              placeholder="¿Qué quieres compartir?"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition">
              Publicar
            </button>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-6 text-secondary">Feed de la Comunidad</h2>

        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    {post.foto}
                  </div>
                  <div>
                    <p className="font-bold text-secondary">@{post.usuario}</p>
                    <p className="text-sm text-gray-500">hace 2 horas</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <p className="mb-4 text-gray-800">{post.texto}</p>
                {post.imagen && (
                  <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center text-6xl mb-4">
                    {post.imagen}
                  </div>
                )}
                
                <div className="flex items-center gap-6 text-gray-600">
                  <button className="flex items-center gap-2 hover:text-primary transition">
                    <span className="text-xl">❤️</span>
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition">
                    <span className="text-xl">💬</span>
                    <span>{post.comentarios}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition">
                    <span className="text-xl">📤</span>
                    <span>Compartir</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-primary text-white rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold mb-2">¿Quieres conectar con más gente?</h3>
          <p className="mb-4">Upgrade a Pro Lite para contactar usuarios y hacer matches</p>
          <button className="bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Conocer Pro Lite
          </button>
        </div>
      </div>
    </div>
  );
}
