import { FiMail, FiCamera, FiImage, FiEdit3 } from 'react-icons/fi'

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Chi Sono
            </span>
          </h1>
        </div>

        {/* About Section */}
        <section className="bg-purple-900/30 border border-purple-500/20 rounded-2xl p-8 mb-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-purple-200 text-lg leading-relaxed mb-6">
              Benvenuto nel mio mondo creativo. Sono un artista poliedrico che si esprime attraverso 
              diverse forme d'arte: la fotografia, l'arte digitale e la scrittura teatrale.
            </p>
            <p className="text-purple-200 text-lg leading-relaxed mb-6">
              Ogni immagine che catturo, ogni opera digitale che creo e ogni testo che scrivo 
              racconta una storia unica. La mia missione è evocare emozioni e creare connessioni 
              attraverso l'arte.
            </p>
            <p className="text-purple-200 text-lg leading-relaxed">
              Questo spazio è la mia galleria virtuale, dove condivido le mie visioni e le mie 
              riflessioni sul processo creativo.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Le Mie Competenze</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl mb-4">
                <FiCamera className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Fotografia</h3>
              <p className="text-purple-300 text-sm">
                Specializzato in fotografia di eventi, ritratti e reportage.
              </p>
            </div>

            <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl mb-4">
                <FiImage className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Arte Digitale</h3>
              <p className="text-purple-300 text-sm">
                Creazione di opere digitali uniche e illustrazioni.
              </p>
            </div>

            <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-xl mb-4">
                <FiEdit3 className="text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Scrittura Teatrale</h3>
              <p className="text-purple-300 text-sm">
                Drammaturgia, sceneggiature e testi per performance.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contatti" className="scroll-mt-24">
          <div className="bg-gradient-to-br from-purple-800/50 to-indigo-900/50 border border-purple-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Contattami</h2>
            <p className="text-purple-200 text-center mb-8">
              Hai un progetto in mente? Vuoi collaborare? Non esitare a contattarmi!
            </p>
            <div className="flex justify-center">
              <a
                href="mailto:antoniosta2005@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-pink-500 text-white font-semibold rounded-full hover:from-amber-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-pink-500/25"
              >
                <FiMail className="text-xl" />
                antoniosta2005@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
