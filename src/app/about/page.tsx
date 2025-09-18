export default function About() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
      <section className="min-h-screen flex items-center justify-center p-8">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl w-full items-center">
          <div className="flex justify-center">
            <img
              src="/me.jpg"
              alt="Foto Saya"
              className="rounded-xl shadow-lg w-72 h-auto border-4 border-green-600"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-green-800 mb-4">About Me</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
             Saya adalah seorang siswa SMK jurusan Rekayasa Perangkat Lunak (RPL)
             yang memiliki ketertarikan besar di bidang teknologi, khususnya dalam
             pengembangan website.
            </p>
            <p className="mt-4 text-lg text-gray-700 leading-relaxed">
             Selain dunia teknologi, saya juga memiliki hobi berolahraga, terutama basket.
             Hanya olahraga ini menjadi cara saya untuk bersenang-senang sekaligus menjaga kesehatan.
            </p>
          </div>
        </div>
      </section>

      <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-white">
        <h2 className="text-3xl font-bold text-green-800 mb-6">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          <div className="p-6 bg-green-100 rounded-lg shadow">Project 1</div>
          <div className="p-6 bg-green-100 rounded-lg shadow">Project 2</div>
          <div className="p-6 bg-green-100 rounded-lg shadow">Project 3</div>
        </div>
      </section>

      <section className="min-h-screen flex flex-col items-center justify-center p-8">
        <h2 className="text-3xl font-bold text-green-800 mb-6">Skills</h2>
        <ul className="grid md:grid-cols-3 gap-6 max-w-3xl w-full text-center">
          <li className="p-6 bg-green-100 rounded-lg shadow">HTML</li>
          <li className="p-6 bg-green-100 rounded-lg shadow">CSS</li>
          <li className="p-6 bg-green-100 rounded-lg shadow">Java</li>
          <li className="p-6 bg-green-100 rounded-lg shadow">C#</li>
          <li className="p-6 bg-green-100 rounded-lg shadow">Next.js</li>
          <li className="p-6 bg-green-100 rounded-lg shadow">Tailwind CSS</li>
        </ul>
      </section>

      <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-white">
        <h2 className="text-3xl font-bold text-green-800 mb-4">Contact</h2>
        <p className="text-lg text-gray-700 mb-6 text-center">Hubungi saya melalui email di bawah ini untuk kerja sama atau pertanyaan lebih lanjut.</p>
        <a href="/" className="text-lg text-blue-700 mb-6 text-center">jkevinxcc@gmail.com</a>
      </section>
    </main>
  );
}
