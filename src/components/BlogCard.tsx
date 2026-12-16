import { stripHtml } from "@/utils/stripHtml";
import Image from "next/image";
import Link from "next/link";
import moment from "moment";


type Props = {
  post: {
    imageDescription: string;
    alt: string;
    title: string;
    imageTitle: string;
    image: string;
    category: string;
    date: string;
    slug: string;
    excerpt: string;
    readTime: string;
  };
};

const BlogCard = ({ post }: Props) => {
  return (
    <article className="group bg-gray-50 hover:bg-gray-100 border border-gray-100  overflow-hidden transition-all duration-300 flex flex-col justify-between">
      {/* 1. TOP COVER IMAGE SECTION */}
      <div className="relative w-full h-48 bg-gray-900 overflow-hidden border-b border-gray-900/60">
        {/* Subtle Dark Gradient Overlay for Professional Aesthetics */}
        <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

        <Image
          src={post.image || "/api/placeholder/400/250"}
          title={post?.imageTitle}
          alt={`${post?.alt} architectural concept blueprint`}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          width={400}
          height={400}
          aria-description={post?.imageDescription}
        />

        {/* Absolute Floating Category Badge on Image */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 backdrop-blur-md">
            {post.category}
          </span>
        </div>
      </div>

      {/* 2. CORE TEXT CONTENT PIPELINE */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          {/* SEO Optimized Semantic Date Element */}
          <div className="text-[11px] text-gray-500 font-mono tracking-wide">
            <time className="text-gray-400" dateTime={post?.date}>
              {moment.utc(post?.date).format("MMMM D, YYYY")}
            </time>
          </div>

          {/* Main Context Title Heading */}
          <h3 className="text-lg font-bold group-hover:text-blue-500 transition-colors duration-200 leading-snug line-clamp-2">
            <Link href={`/blog/${post.slug}`} className="focus:outline-none">
              {post.title}
            </Link>
          </h3>

          {/* Excerpt Summary Content */}
          <p className="text-gray-500 text-sm leading-relaxed font-light line-clamp-3">
            {stripHtml(post.excerpt)}
          </p>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
