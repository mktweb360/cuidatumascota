import Link from "next/link";
import type { Metadata } from "next";
import { categories, getFeaturedProducts } from "@/data/products";
import { getLatestPosts, posts } from "@/data/posts";
import ProductCard from "@/components/ProductCard";
import HeroBackground from "@/components/HeroBackground";
import EmailCaptureSection from "@/components/EmailCaptureSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.cuidatumascota.es/",
  },
};

export default function HomePage() {
  const featured = getFeaturedProducts(6);
  const latestPosts = getLatestPosts(4);
  const guideGroups = Object.entries(posts.reduce<Record<string, typeof posts>>((acc, p) => { (acc[p.category] ||= []).push(p); return acc; }, {})).sort((x, y) => y[1].length - x[1].length);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden text-white py-20 px-4" style={{minHeight: "520px"}}>
        <HeroBackground overlay="from-cyan-900/90 via-teal-800/80 to-cyan-900/85" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🐾🐕🐈</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Todo lo que tu mascota<br className="hidden sm:block" /> necesita, bien elegido
          </h1>
          <p className="text-cyan-100 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
            Guías honestas y análisis de alimentación, salud y accesorios para perros y gatos. Sin publicidad encubierta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tienda" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl text-lg transition-colors">
              Ver productos →
            </Link>
            <Link href="/blog" className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3 rounded-xl text-lg transition-colors border border-white/30">
              Leer guías
            </Link>
          </div>
        </div>
      </section>

      {/* Campaña de temporada: enlaza desde la portada la guía de Navidad y Reyes (10/12/2026; Black Friday ya pasó) */}
      <section aria-label="Campaña de temporada" className="bg-cyan-50 border-y border-cyan-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-extrabold text-gray-900 mb-1">Navidad y Reyes: guías para comprar con criterio</h2>
          <p className="text-sm text-gray-600 mb-4">Lo que conviene mirar antes de comprar para tu mascota. El precio actual lo ves en la ficha de la tienda.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/blog/regalos-navidad-reyes-perros-gatos" className="block rounded-xl bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-gray-900">Regalos para perros, gatos y sus dueños</span>
              <span className="block text-sm text-gray-600">ideas según la mascota</span>
            </Link>
          </div>
        </div>
      </section>


      {/* Aviso vet */}
      <div className="bg-cyan-50 border-b border-cyan-100 py-3 px-4 text-center text-sm text-cyan-800">
        🩺 <strong>Aviso:</strong> Todo el contenido es informativo. Consulta siempre con tu veterinario antes de cambiar la alimentación o tratamiento de tu mascota.
      </div>

      {/* Categorías */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6 text-center">Explora por categoría</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/tienda/${cat.slug}`}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all p-4 text-center group"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="font-bold text-gray-800 text-sm group-hover:text-cyan-700 transition-colors leading-tight">{cat.name}</div>
              <div className="text-xs text-gray-400 mt-1">Ver categoría</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Productos destacados */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900">Productos más recomendados</h2>
          <Link href="/tienda" className="text-cyan-700 font-semibold text-sm hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Por qué confiar */}
      <section className="bg-cyan-50 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8">¿Por qué confiar en CuidaTuMascota.es?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "🔍", title: "Análisis honestos", desc: "Evaluamos cada producto con criterios veterinarios y de bienestar animal. Sin pagos por recomendar productos." },
              { icon: "🩺", title: "Respaldo veterinario", desc: "Los artículos de salud y nutrición incluyen siempre el aviso de consulta veterinaria. Tu mascota primero." },
              { icon: "🛒", title: "Enlaces directos a la ficha", desc: "Te llevamos a la ficha de cada producto en la tienda para que veas allí el precio y la disponibilidad actualizados." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Últimos artículos */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900">Últimas guías y análisis</h2>
          <Link href="/blog" className="text-cyan-700 font-semibold text-sm hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-cyan-600 uppercase tracking-wide">{post.category}</span>
                {post.isHealth && <span className="text-xs text-cyan-500">🩺</span>}
              </div>
              <h3 className="font-extrabold text-gray-900 mt-1 mb-2 leading-tight hover:text-cyan-700 transition-colors">{post.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2">{post.excerpt}</p>
              <p className="text-xs text-gray-400 mt-3">{post.readTime} min de lectura</p>
            </Link>
          ))}
        </div>
      </section>
      {/* Todas las guías por tema (enlaza las 60 guías desde la portada) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Todas las guías por tema</h2>
        <p className="text-gray-600 mb-8">{posts.length} guías sobre cuidados, alimentación, salud y accesorios para perros y gatos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guideGroups.map(([category, items]) => (
            <div key={category}>
              <h3 className="font-bold text-gray-900 mb-2">{category}</h3>
              <ul className="space-y-1.5 text-sm">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="text-cyan-700 hover:text-cyan-900 hover:underline">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* LEAD MAGNET — Captura de email */}
      <EmailCaptureSection />

    </>
  );
}
