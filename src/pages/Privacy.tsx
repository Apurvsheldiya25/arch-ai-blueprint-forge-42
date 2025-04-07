
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Privacy = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose prose-blue max-w-none">
        <p className="text-lg mb-4">
          Last updated: April 7, 2025
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
        <p>
          We collect information that you provide directly to us when you register for an account, create or modify your profile, set preferences, or make purchases through the Service.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
        <p>
          We use the information we collect to provide, maintain, and improve our Services, including to process transactions, send you related information, and provide customer support.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Sharing Your Information</h2>
        <p>
          We do not share your personal information with companies, organizations, or individuals outside of ArchAI except in the following cases: with your consent, to comply with laws, to protect rights and safety, and with our service providers.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Security</h2>
        <p>
          We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration, and destruction.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Changes to this Policy</h2>
        <p>
          We may change this Privacy Policy from time to time. We will post any changes on this page and, if the changes are significant, provide a more prominent notice.
        </p>
        
        <div className="mt-8">
          <Button asChild>
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
