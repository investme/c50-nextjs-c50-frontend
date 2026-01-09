
import Image from 'next/image'
export default function Nav(){ 
  return (
    <nav className="header sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 relative">
            <Image src="/assets/logo.png" alt="C50" fill style={{objectFit:'contain'}} />
          </div>
          <div>
            <div className="text-xl font-bold" style={{color:'#166534'}}>C50</div>
            <div className="text-sm text-slate-600">Oroganic Growth, Real Impact</div>
          </div>
        </div>
        <div className="space-x-3 hidden sm:flex">
          <a className="px-3 py-2 rounded hover:bg-white">Dashboard</a>
          <a className="px-3 py-2 rounded hover:bg-white">Portfolio</a>
          <a className="px-3 py-2 rounded hover:bg-white">Bots</a>
          <a className="px-3 py-2 rounded hover:bg-white">Governance</a>
        </div>
      </div>
    </nav>
  )
}
