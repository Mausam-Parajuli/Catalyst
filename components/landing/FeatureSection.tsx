// components/FeatureSection.jsx
import Container from '@/components/ui/Container';
import { FaUsers, FaComments, FaChalkboardTeacher, FaRobot } from 'react-icons/fa';

const features = [
  {
    title: 'Communities',
    description: 'Connect with like-minded people and grow together.',
    icon: <FaUsers className="text-purple-500 w-10 h-10" />,
  },
  {
    title: 'Realtime Communication',
    description: 'Chat instantly and collaborate in real-time.',
    icon: <FaComments className="text-purple-500 w-10 h-10" />,
  },
  {
    title: 'Mentors',
    description: 'Learn from experienced mentors in your field.',
    icon: <FaChalkboardTeacher className="text-purple-500 w-10 h-10" />,
  },
  {
    title: 'AI Legal Guide',
    description: 'Get AI-powered guidance for legal queries.',
    icon: <FaRobot className="text-purple-500 w-10 h-10" />,
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="bg-white/80 backdrop-blur-md shadow-xl py-20">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side - Quarter width */}
          <div className="lg:w-1/4 flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-purple-500 mb-4">Our Features</h2>
            <p className="text-gray-600">
              {/* Explore the key features that make our platform unique and powerful. Designed
              to enhance collaboration, learning, and guidance. */}
              Expand your horizons and grow with likeminded people with real world expertise. 
            </p>
          </div>

          {/* Right Side - Three Quarter width */}
          <div className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className="mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl text-purple-400 font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
