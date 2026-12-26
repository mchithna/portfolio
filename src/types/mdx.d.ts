declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const frontmatter: {
    slug: string;
    title: string;
  };

  const MDXContent: ComponentType;
  export default MDXContent;
}
