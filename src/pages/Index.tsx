
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Cloud, Database, Code, GitBranch, FlaskConical } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-blue-50">
      {/* Hero Section */}
      <header className="container mx-auto max-w-7xl px-4 pt-24 pb-16 text-center">
        <div className="bg-blue-600/10 text-blue-600 rounded-full px-4 py-1.5 text-sm font-medium inline-flex items-center mb-8">
          <span className="animate-pulse mr-1.5">●</span> Now with AI-powered diagram generation
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
          Arch<span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">AI</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          The intelligent cloud architecture platform for designing, visualizing, and optimizing your multi-cloud infrastructure
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <Button asChild size="lg" className="px-8 h-12 text-base">
            <Link to="/editor" className="flex items-center">Try Editor Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-8 h-12 text-base">
            <Link to="/dashboard">View Dashboard</Link>
          </Button>
        </div>
        
        {/* Preview Image */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
            <div className="h-[300px] sm:h-[400px] md:h-[500px] bg-gray-50 flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-lg font-medium">
                Architecture Editor Preview
              </div>
              <div className="absolute top-0 left-0 right-0 h-10 bg-white border-b border-gray-200 flex items-center px-4">
                <div className="flex space-x-2 mr-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-sm text-gray-500">My Cloud Architecture</div>
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium">
            Generate with AI in seconds
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Powerful Architecture Tools</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">Everything you need to design, document, and deploy your cloud infrastructure</p>
          
          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard 
              title="Multi-Cloud Support"
              description="Comprehensive component libraries for AWS, Azure, and Google Cloud Platform with accurate visualizations"
              icon={<Cloud className="h-8 w-8" />}
            />
            <FeatureCard 
              title="AI Generation"
              description="Create architecture diagrams from text prompts using our proprietary algorithm trained on best practices"
              icon={<FlaskConical className="h-8 w-8" />}
            />
            <FeatureCard 
              title="Version Control"
              description="Track changes, review history, and collaborate with your team seamlessly"
              icon={<GitBranch className="h-8 w-8" />}
            />
            <FeatureCard 
              title="Visual Editor"
              description="Intuitive drag-and-drop interface with professional diagram creation tools"
              icon={<Code className="h-8 w-8" />}
            />
            <FeatureCard 
              title="Cost Estimation"
              description="Get real-time cost estimates for your infrastructure based on current cloud provider pricing"
              icon={<Database className="h-8 w-8" />}
            />
            <FeatureCard 
              title="Export Options"
              description="Export to popular formats or generate Infrastructure as Code templates automatically"
              icon={<Code className="h-8 w-8" />}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-10 max-w-3xl mx-auto border border-gray-100">
            <h2 className="text-3xl font-bold mb-4">Ready to visualize your cloud infrastructure?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of cloud architects creating beautiful, functional diagrams today.
            </p>
            <Button asChild size="lg" className="px-8 h-12 text-base">
              <Link to="/signup">Get Started For Free</Link>
            </Button>
            <p className="text-sm text-gray-500 mt-4">No credit card required</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-10 md:mb-0">
              <h3 className="text-2xl font-bold mb-4">Arch<span className="text-blue-400">AI</span></h3>
              <p className="text-gray-400 max-w-md">
                The ultimate tool for cloud architects to design, visualize, and share complex infrastructure diagrams.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">GitHub</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
                  <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                  <li><Link to="/roadmap" className="hover:text-white transition-colors">Roadmap</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
                  <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                  <li><Link to="/templates" className="hover:text-white transition-colors">Templates</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                  <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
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
  icon: React.ReactNode;
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center text-center">
      <div className="bg-blue-50 text-blue-600 p-3 rounded-lg mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Index;
