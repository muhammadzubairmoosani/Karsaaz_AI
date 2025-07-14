import React from "react";
import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    title:
      "How Intelligent Chat is Streamlining Customer Support for Businesses",
    date: "Jan 27, 2025",
    comments: 0,
    author: "Admin",
    image: "/blog1.jpg", // Replace with actual image or use a placeholder
  },
  {
    id: 2,
    title: "Top 5 Use Cases for AI-Powered Assistance in 2025",
    date: "Jan 27, 2025",
    comments: 0,
    author: "Admin",
    image: "/blog1.jpg", // Same placeholder
  },
  {
    id: 3,
    title:
      "Revolutionizing Communication: Karsaaz AI The Future of Intelligent Chatbots",
    date: "Jan 27, 2025",
    comments: 0,
    author: "Admin",
    image: "/blog1.jpg", // Same placeholder
  },
];

export default function BlogsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-12">
        Intelligent Chat & Assistance
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map((blog, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-64">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={idx === 0}
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="flex items-center mb-4">
                <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-gray-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118A7.5 7.5 0 0112 15.75a7.5 7.5 0 017.5 4.368"
                    />
                  </svg>
                </span>
                <span className="text-sm text-[#8B5CF6] font-medium">
                  {blog.author}
                </span>
              </div>
              <Link href={`/blogs/${blog.id}`} className="block group">
                <h2 className="text-2xl font-bold mb-4 leading-tight group-hover:text-[#8B5CF6] transition-colors">
                  {blog.title}
                </h2>
              </Link>
              <div className="flex items-center text-gray-400 text-sm gap-6 mt-auto">
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                  {blog.date}
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2h2m10 0V6a4 4 0 00-8 0v2m8 0H7"
                    />
                  </svg>
                  {blog.comments} Comments
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
