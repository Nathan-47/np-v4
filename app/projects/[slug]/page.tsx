import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjectSlugs } from "@/app/lib/projects";
import { PageProps } from "@/app/lib/types";
import { LinkButton } from "@/app/components/linkButton";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };

  const title = `Nathan Parchment | ${project.meta.title}`;
  const image = "/np_logo.png";

  return {
    title,
    description: project.meta.description,
    openGraph: {
      title,
      description: project.meta.description,
      images: [{ url: image, alt: project.meta.title }],
    },
    twitter: {
      card: "summary",
      title,
      description: project.meta.description,
      images: [image],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="w-full max-w-3xl mx-auto mb-14 px-6 sm:px-16">
      <article className="prose prose-invert max-w-none">
        <h1>{project.meta.title}</h1>
        <p>{project.meta.description}</p>
        <MDXRemote source={project.content} components={{ LinkButton }}/>
      </article>
    </main>
  );
}
