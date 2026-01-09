
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
        <div className="w-40 h-40 relative mx-auto mb-4">
          <Image src="/assets/logo.png" alt="C50" fill style={{objectFit:'contain'}} />
        </div>
        <h1 className="text-4xl font-bold" style={{color:'#166534'}}>C50</h1>
        <p className="mt-3 text-lg text-slate-700">Oroganic Growth, Real Impact</p>
      </motion.div>
    </section>
  )
}
