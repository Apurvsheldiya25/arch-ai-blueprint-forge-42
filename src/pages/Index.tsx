
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <header className="container mx-auto max-w-7xl px-4 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
          Arch<span className="text-blue-600">AI</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Generate, edit, and manage multi-cloud architecture diagrams with AI assistance
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg" className="px-8">
            <Link to="/editor">Try Editor</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-8">
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Visual Editor"
              description="Intuitive Miro/Figma-style interface with drag-and-drop cloud components"
              icon="🎨"
            />
            <FeatureCard 
              title="AI Generation"
              description="Create architecture diagrams from text prompts using our proprietary algorithm"
              icon="🤖"
            />
            <FeatureCard 
              title="Multi-Cloud Support"
              description="Comprehensive libraries for AWS, Azure, and Google Cloud Platform"
              icon="☁️"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to visualize your cloud infrastructure?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Start creating beautiful, functional cloud architecture diagrams today.
          </p>
          <Button asChild size="lg" className="px-8">
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0">
              <h3 className="text-2xl font-bold mb-4">Arch<span className="text-blue-400">AI</span></h3>
              <p className="text-gray-400 max-w-md">
                The ultimate tool for cloud architects to design, visualize, and share complex infrastructure diagrams.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-3">Product</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/features" className="hover:text-white">Features</Link></li>
                  <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/docs" className="hover:text-white">Documentation</Link></li>
                  <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                  <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} ArchAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Feature Card component for the features section
const FeatureCard = ({ 
  title, 
  description, 
  icon 
}: { 
  title: string; 
  description: string; 
  icon: string;
}) => {
  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Index;
