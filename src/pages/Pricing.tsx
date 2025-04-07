
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const Pricing = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Choose the plan that's right for you and start creating stunning cloud architecture diagrams.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free Tier */}
          <div className="rounded-3xl p-8 ring-1 ring-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold leading-8 text-gray-900">Free</h3>
            <p className="mt-4 text-sm leading-6 text-gray-500">
              Perfect for trying out ArchAI
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-bold tracking-tight text-gray-900">$0</span>
              <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
            </p>
            <Button className="mt-6 w-full">Get Started</Button>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Up to 3 projects</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Basic cloud components</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Limited AI generations</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>7-day version history</span>
              </li>
            </ul>
          </div>

          {/* Pro Tier */}
          <div className="rounded-3xl p-8 ring-1 ring-gray-200 bg-gradient-to-b from-blue-50 to-blue-100 shadow-md hover:shadow-lg transition-shadow relative">
            <div className="absolute top-0 -translate-y-1/2 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
              Popular
            </div>
            <h3 className="text-lg font-semibold leading-8 text-gray-900">Pro</h3>
            <p className="mt-4 text-sm leading-6 text-gray-500">
              Everything you need for professional diagrams
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-bold tracking-tight text-gray-900">$19</span>
              <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
            </p>
            <Button className="mt-6 w-full bg-blue-600 hover:bg-blue-700">Subscribe</Button>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Up to 20 projects</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Full cloud component library</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Advanced AI generations</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>30-day version history</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Team sharing (up to 5 members)</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Basic IaC export</span>
              </li>
            </ul>
          </div>

          {/* Enterprise Tier */}
          <div className="rounded-3xl p-8 ring-1 ring-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold leading-8 text-gray-900">Enterprise</h3>
            <p className="mt-4 text-sm leading-6 text-gray-500">
              For organizations with advanced needs
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-bold tracking-tight text-gray-900">$49</span>
              <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
            </p>
            <Button className="mt-6 w-full" variant="outline">Contact Sales</Button>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Unlimited projects</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Complete component libraries</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Priority AI access</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Unlimited version history</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Unlimited team members</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Advanced IaC export</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Dedicated support</span>
              </li>
              <li className="flex gap-x-3">
                <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>Custom integrations</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
