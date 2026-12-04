import Link from "next/link";
import Image from "next/image";
import { getProject, getProjectSlugs } from "@/app/lib/projects";

export default function ProjectPage() {
  const posts = getProjectSlugs()
    .map((slug) => ({ slug, ...getProject(slug)!.meta }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <main className="w-full max-w-5xl mx-auto mb-14 px-6 sm:px-16">
      <h1 className="mb-8">Projects</h1>
      <p className="-mt-6 mb-15 italic">Logs of my builds and designs</p>

      <div className="group/list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/projects/${post.slug}`}
            className="block transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100!"
          >
            {post.image && (
              <div className="relative w-full aspect-video mb-3 overflow-hidden rounded-lg">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                  loading="eager"
                />
              </div>
            )}
            <h2 className="text-lg">{post.title}</h2>
            <p className="text-sm">{post.description}</p>
            {post.tags && post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2 mt-2">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs px-2 mt-4 py-0.5 rounded-full border border-white/90"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}
