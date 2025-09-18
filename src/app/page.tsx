export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-green-200 to-green-700 p-8">
      <h1 className="max-w-4xl font-bold grid md:grid-cols-2 gap-8 items-center bg-green rounded-xl shadow-lg p-6">Welcome to My Portfolio</h1>
      <p className="text-green-800 mb-6 max-w-lg font-semibold text-center">Halo!   Saya sedang belajar menjadi seorang software developer. Klik tombol di bawah untuk mengenal saya lebih dekat.</p>
      <a href="/about" className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors">About Me</a>
    </main>
  );
}
