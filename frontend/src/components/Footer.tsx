export default function Footer() {
  return (
    <footer style={{ background: '#111111' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-amber-500 text-sm">© 2017 NOVA traduções e serviços</p>
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-8">
          <a href="https://www.instagram.com/traducaosimultaneasalvador/" target="_blank" rel="noopener noreferrer"
            className="text-amber-500 text-sm hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @traducaosimultaneasalvador
          </a>
          <a href="mailto:contato@novatraducoes.com" className="text-amber-500 text-sm hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            contato@novatraducoes.com
          </a>
        </div>
      </div>
    </footer>
  )
}
