export type PageProps = { params: Promise<{ slug: string }> };

export type ProjectMeta = {
  title: string;
  description: string;
  date: string;
  image?: string;
  tags?: string[];
};
