
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Documentation = () => {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Documentation</h1>
      <p className="text-xl text-gray-600 mb-8">Learn how to use ArchAI effectively</p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">Getting Started</h2>
          <p className="text-gray-600 mb-4">
            Learn the basics of ArchAI and how to create your first architecture diagram.
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/getting-started">Read Guide</Link>
          </Button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">Cloud Components</h2>
          <p className="text-gray-600 mb-4">
            Explore all available cloud service components and how to use them.
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/components">View Components</Link>
          </Button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">AI Assistant</h2>
          <p className="text-gray-600 mb-4">
            Learn how to leverage our AI assistant to optimize your cloud architecture.
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/ai-assistant">Learn More</Link>
          </Button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">Best Practices</h2>
          <p className="text-gray-600 mb-4">
            Follow our recommended best practices for cloud architecture design.
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/best-practices">View Guide</Link>
          </Button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">IaC Export</h2>
          <p className="text-gray-600 mb-4">
            Learn how to export your diagrams as Infrastructure as Code (IaC).
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/iac-export">View Guide</Link>
          </Button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">Collaboration</h2>
          <p className="text-gray-600 mb-4">
            Learn how to share and collaborate on architecture diagrams with your team.
          </p>
          <Button variant="outline" asChild>
            <Link to="/docs/collaboration">View Guide</Link>
          </Button>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
        <Button>Contact Support</Button>
      </div>
    </div>
  );
};

export default Documentation;
