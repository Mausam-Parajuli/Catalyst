import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-white/80 backdrop-blur-md shadow-xl">
      <Container>
        <div className="py-32 text-center">

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-purple-500">
            Catalyst 
            <span className="text-3xl block text-slate-700">
              Get your startup off the ground
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Connect with consumers and investors in one place
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link href="/signin">
              <Button className="px-8 py-3 text-base">
                Signup for Catalyst
              </Button>
            </Link>

            {/* <Link href="#features">
              <Button variant="outline" className="px-8 py-3 text-base">
                View features
              </Button>
            </Link> */}
          </div>

        </div>
      </Container>
    </section>
  )
}
