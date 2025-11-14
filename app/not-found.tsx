export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark">
      <div className="text-center">
        <h1 className="text-6xl font-black text-primary font-display mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">Sayfa Bulunamadı</p>
        <a
          href="/"
          className="px-8 py-4 bg-gradient-to-r from-primary to-primary-dark rounded-full font-bold text-white hover:shadow-lg hover:shadow-primary/50 transition-all inline-block"
        >
          Ana Sayfaya Dön
        </a>
      </div>
    </div>
  )
}

