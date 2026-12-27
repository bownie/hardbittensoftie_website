import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import config from "@/config";
import { getAssetPath } from "@/utils/withBase";
import { getSortedPosts } from "@/utils/getSortedPosts";

export const GET: APIRoute = async () => {
  const posts = getSortedPosts(await getCollection("posts"));

  return rss({
    title: `${config.site.title} | Writing`,
    description: "Notes from the desk of Richard W. Bown.",
    site: new URL(config.site.url),
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDatetime,
      link: getAssetPath(`writing/${post.id}/`),
    })),
  });
};
