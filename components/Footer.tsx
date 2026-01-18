import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Chilo<span className="text-primary">Pro</span>
            </h3>
            <p className="text-gray-400">
              Tu compañero inteligente de fitness. Encuentra gimnasios chilos, aprende ejercicios pro y conéctate con tu comunidad.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Producto</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/gimnasios" className="hover:text-primary transition">Gimnasios</Link></li>
              <li><Link href="/ejercicios" className="hover:text-primary transition">Ejercicios</Link></li>
              <li><Link href="/gym-on" className="hover:text-primary transition">Gym On</Link></li>
              <li><Link href="/pro" className="hover:text-primary transition">ChiloPro PRO</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Comunidad</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/comunidad" className="hover:text-primary transition">Red Social</Link></li>
              <li><Link href="/conocimiento" className="hover:text-primary transition">Biblioteca</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Ayuda</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/sobre-nosotros" className="hover:text-primary transition">Sobre Nosotros</Link></li>
              <li><Link href="/contacto" className="hover:text-primary transition">Contacto</Link></li>
              <li><Link href="/privacidad" className="hover:text-primary transition">Privacidad</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ChiloPro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
