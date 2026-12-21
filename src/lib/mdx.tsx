import React from "react";
import Link from "next/link";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { AFFILIATE_REL, isExternalUrl } from "./site";
import { LookbookGrid } from "@/components/mdx/LookbookGrid";
import { FitScaleBar } from "@/components/mdx/FitScaleBar";
import { ShopTheLookStrip } from "@/components/mdx/ShopTheLookStrip";
import { PinterestSaveButton } from "@/components/mdx/PinterestSaveButton";

function SmartAnchor(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href = "", children, ...rest } = props;
  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel={AFFILIATE_REL} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

export const mdxComponents = {
  a: SmartAnchor,
  LookbookGrid,
  FitScaleBar,
  ShopTheLookStrip,
  PinterestSaveButton,
};

export async function renderMdxContent(source: string) {
  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return <MDXContent components={mdxComponents} />;
}
