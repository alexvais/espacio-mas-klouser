interface HeaderProps {
  comunidad: string
  creador: string
  username: string
}

export function Header({ comunidad, creador, username }: HeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/40 to-transparent backdrop-blur-sm">
      <div className="flex items-center justify-center gap-2 py-4 px-6">
        <span className="text-sm text-purple-200">Con 💜 del equipo de</span>
        <a
          href="https://www.instagram.com/klouser.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105"
        >
          <img src="/images/klouser-20logo.png" alt="Klouser" className="h-5" />
        </a>
      </div>
    </div>
  )
}
