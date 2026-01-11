import Container from '@/components/ui/Container'

const features = [
  {
    title: 'Authentication built-in',
    description:
      'Secure email and social login powered by Supabase.',
  },
  {
    title: 'Centralized dashboard',
    description:
      'Manage everything from a single, intuitive interface.',
  },
  {
    title: 'Designed to scale',
    description:
      'Modern architecture that grows with your product.',
  },
]

export default function About() {
  return (
    <section id="About" className="bg-blue-300/80 backdrop-blur-md shadow-xl">
      <Container>

        <div className="flex flex-col lg:flex-row min-h-screen">
  {/* First half */}
  <div className="lg:w-1/2 flex flex-col justify-center items-center p-8">
    <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-center">
      Fuel Your Startup Success
    </h2>
    <p className="mt-4 text-slate-600 text-center">
      See what the customers want.
    </p>
    <p className="mt-4 text-slate-600 text-center">
      Invite the investors and VCS.
    </p>
    <p className="mt-4 text-slate-600 text-center">
      Reach capable employees and mentors.
    </p>
    <p className="mt-4 text-slate-600 text-center">
      Avoid legal pitfalls.
    </p>
  </div>

  {/* Second half */}
  <div className=" lg:w-1/2 flex flex-col justify-center items-start p-8 gap-6">
    {features.map((feature, idx) => (
      <div key={idx}>
        <h3 className="text-lg font-semibold text-slate-900">
          {feature.title}
        </h3>
        <p className="mt-2 text-slate-600 leading-relaxed">
          {feature.description}
        </p>
      </div>
    ))}
  </div>
</div>


      </Container>
    </section>
  )
}
