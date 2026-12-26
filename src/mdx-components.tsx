import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: ({ children }) => <h2 className="case-h2">{children}</h2>,
  p: ({ children }) => <p className="case-p">{children}</p>,
  ul: ({ children }) => <ul className="case-ul">{children}</ul>,
  li: ({ children }) => <li>{children}</li>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
