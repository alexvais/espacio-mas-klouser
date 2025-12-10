interface HeaderProps {
  comunidad: string
  creador: string
  username: string
}

export function Header({ comunidad, creador, username }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-klouser-cream/95 backdrop-blur-sm border-b border-klouser-dark/10">
      <div className="mx-auto max-w-md px-4 py-4">
        <div className="flex items-center gap-3">
          <img src="/images/flower-icon.png" alt="Klouser" className="h-10 w-10" />
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-klouser-dark truncate">{comunidad}</h1>
            <p className="text-sm text-klouser-dark/70">
              por {creador} · <span className="text-klouser-blue">@{username}</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
