
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import dynamic from 'next/dynamic'
const Dashboard = dynamic(()=>import('../components/Dashboard'), { ssr:false })

export default function Home(){
  return (
    <div>
      <Nav />
      <Hero />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Dashboard />
      </main>
    </div>
  )
}
