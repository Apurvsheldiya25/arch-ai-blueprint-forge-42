
import { Link } from "react-router-dom";

const Blog = () => {
  // Mock data for blog posts
  const blogPosts = [
    {
      id: 1,
      title: "Best Practices for Serverless Architecture",
      excerpt: "Learn how to design efficient and cost-effective serverless architectures for your applications.",
      date: "April 5, 2025",
      author: "Jane Smith",
      category: "Architecture",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Optimizing Cloud Costs: A Comprehensive Guide",
      excerpt: "Discover strategies to optimize your cloud infrastructure costs without sacrificing performance.",
      date: "April 2, 2025",
      author: "John Doe",
      category: "Cost Management",
      readTime: "8 min read",
    },
    {
      id: 3,
      title: "Microservices vs. Monoliths: Making the Right Choice",
      excerpt: "Compare these architecture patterns and learn when to use each approach for your projects.",
      date: "March 28, 2025",
      author: "Alex Johnson",
      category: "Architecture",
      readTime: "6 min read",
    },
    {
      id: 4,
      title: "Building Resilient Cloud Infrastructure",
      excerpt: "Learn how to design fault-tolerant systems that can withstand outages and failures.",
      date: "March 25, 2025",
      author: "Sarah Williams",
      category: "Reliability",
      readTime: "7 min read",
    },
    {
      id: 5,
      title: "Security Best Practices for Cloud Applications",
      excerpt: "Protect your cloud-based applications with these essential security practices.",
      date: "March 20, 2025",
      author: "Michael Brown",
      category: "Security",
      readTime: "9 min read",
    },
  ];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Blog</h1>
      <p className="text-xl text-gray-600 mb-8">Tips, tricks and cloud architecture best practices</p>
      
      <div className="space-y-8">
        {blogPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <Link to={`/blog/${post.id}`} className="block">
                <h2 className="text-xl font-bold mb-3 hover:text-blue-600 transition-colors">{post.title}</h2>
              </Link>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">By {post.author}</span>
                <Link to={`/blog/${post.id}`} className="text-blue-600 hover:text-blue-700">
                  Read more →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-center">
        <nav className="inline-flex rounded-md shadow-sm" aria-label="Pagination">
          <a
            href="#"
            className="px-3 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            Previous
          </a>
          <a
            href="#"
            className="px-3 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-blue-600 hover:bg-blue-50"
          >
            1
          </a>
          <a
            href="#"
            className="px-3 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            2
          </a>
          <a
            href="#"
            className="px-3 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            3
          </a>
          <span className="px-3 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-500">
            ...
          </span>
          <a
            href="#"
            className="px-3 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            8
          </a>
          <a
            href="#"
            className="px-3 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            Next
          </a>
        </nav>
      </div>
    </div>
  );
};

export default Blog;
