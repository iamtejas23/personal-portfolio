import React from 'react';
import { TbArrowUpRight } from 'react-icons/tb';
import { SiMedium } from 'react-icons/si';
import PageBoard from '../PageBoard/PageBoard';
import './BlogCard.css';
import useSEO from '../../hooks/useSEO';
import { BLOG_POSTS, ROUTE_SEO } from '../../seo/seoConfig';

const BLOG_EXTRAS = [
  { tags: ['Git', 'DevOps', 'CI/CD'], image: 'https://cdn-images-1.medium.com/max/1024/1*HrFqAkq-RWxqB3-5bw2PVA.png' },
  { tags: ['Docker', 'ECR', 'Containers'], image: 'https://cdn-images-1.medium.com/max/1024/1*ffB6xr3scuKZ4VQsUMP91w.png' },
  { tags: ['SyncerD', 'Open Source', 'DevOps'], image: 'https://cdn-images-1.medium.com/max/1024/1*bt8UCCFod0hCQ_vfW8NcBw.png' },
];

export const blogData = BLOG_POSTS.map((post, index) => ({
  ...post,
  name: post.headline,
  link: post.url,
  dateTime: post.datePublished,
  ...BLOG_EXTRAS[index],
}));

const BlogCard = () => {
  useSEO({
    ...ROUTE_SEO['/blogs'],
  });

  return (
    <>
      <PageBoard marathi="लेखन" title="Writing">
        Notes on SyncerD and DevOps: Git sync, container images, and keeping
        platforms in lockstep. Published on Medium.
      </PageBoard>

      <div className="wrap blog-list">
        {blogData.map((blog) => (
          <article key={blog.link} className="blog-post">
            <a href={blog.link} target="_blank" rel="noopener noreferrer">
              <span className="blog-cover">
                <img src={blog.image} alt="" loading="lazy" decoding="async" width="1024" height="576" />
              </span>
              <div>
                <time dateTime={blog.dateTime}>{blog.date}</time>
                <h2>{blog.name}</h2>
                <p>{blog.description}</p>
                <span className="blog-read">
                  <SiMedium aria-hidden="true" /> Read on Medium <TbArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </>
  );
};

export default BlogCard;
