import { useRoute, Link } from 'wouter';

const blogPostsData: Record<string, any> = {
  '1': {
    id: 1,
    title: "Blog Post Title 1",
    date: "2024-11-05",
    excerpt: "A brief excerpt or summary of your blog post. This gives readers a preview of what to expect.",
    paperLink: "https://arxiv.org",
    content: `
# Blog Post Title 1

Published on November 5, 2024

## Introduction

This is a sample blog post. You can replace this with your actual content. The blog post is written in markdown format, which makes it easy to format and style your content.

## Main Content

This section contains the main body of your blog post. You can write about your research, technical insights, tutorials, or any topic you're passionate about.

### How to Insert Media Files

**Example 1: Insert a GIF**

[GIF:/example.gif]

**Example 2: Insert an MP4 Video**

[VIDEO:/example.mp4]

**Instructions:**
1. Place your media files (GIF/MP4) in the client/public/ folder
2. Use [GIF:/filename.gif] to insert a GIF image
3. Use [VIDEO:/filename.mp4] to insert an MP4 video
4. Replace /filename with your actual file path (e.g., /my-animation.gif)

### Subsection

You can organize your content using headings and subheadings to make it more readable.

## Conclusion

This is the conclusion section of your blog post. Summarize your main points and provide any final thoughts or recommendations.

## References

You can add references or links to related resources here.

---

**Author:** Xuemin Chi  
**Date:** November 5, 2024
    `
  },
  '2': {
    id: 2,
    title: "Blog Post Title 2",
    date: "2024-10-28",
    excerpt: "Another interesting blog post about robotics, machine learning, or technical topics.",
    paperLink: "https://arxiv.org",
    content: `
# Blog Post Title 2

Published on October 28, 2024

## Introduction

This is another sample blog post template. You can use this structure for all your blog posts.

## Main Content

Replace this content with your actual blog post content. You can include:
- Code snippets
- Images
- Lists
- Tables
- And more

## Conclusion

Wrap up your blog post with a conclusion that summarizes the key points.

---

**Author:** Xuemin Chi  
**Date:** October 28, 2024
    `
  },
  '3': {
    id: 3,
    title: "Blog Post Title 3",
    date: "2024-10-15",
    excerpt: "Share your thoughts and experiences on research, development, or any topic you're passionate about.",
    paperLink: "https://arxiv.org",
    content: `
# Blog Post Title 3

Published on October 15, 2024

## Introduction

This is the third sample blog post.

## Main Content

Add your content here.

## Conclusion

Conclude your thoughts here.

---

**Author:** Xuemin Chi  
**Date:** October 15, 2024
    `
  },
  '4': {
    id: 4,
    title: "Blog Post Title 4",
    date: "2024-09-30",
    excerpt: "Technical tutorial or deep dive into a specific topic related to your research.",
    paperLink: "https://arxiv.org",
    content: `
# Blog Post Title 4

Published on September 30, 2024

## Introduction

This is the fourth sample blog post.

## Main Content

Add your technical content here.

## Conclusion

Conclude your technical discussion here.

---

**Author:** Xuemin Chi  
**Date:** September 30, 2024
    `
  }
};

function renderLine(line: string, index: number) {
  const gifMatch = line.match(/^\[GIF:(.+)\]$/);
  if (gifMatch) {
    const gifPath = gifMatch[1];
    return (
      <div key={index} style={{ margin: '20px 0', textAlign: 'center' }}>
        <img
          src={gifPath}
          alt="GIF Animation"
          style={{ maxWidth: '100%', height: 'auto', border: '1px solid var(--border)', borderRadius: '6px' }}
        />
      </div>
    );
  }

  const videoMatch = line.match(/^\[VIDEO:(.+)\]$/);
  if (videoMatch) {
    const videoPath = videoMatch[1];
    return (
      <div key={index} style={{ margin: '20px 0' }}>
        <video
          controls
          style={{ width: '100%', maxWidth: '800px', height: 'auto', border: '1px solid var(--border)', borderRadius: '6px' }}
        >
          <source src={videoPath} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  if (line.startsWith('# ')) {
    return (
      <h2 key={index} style={{ marginTop: '28px', marginBottom: '12px' }}>
        {line.replace('# ', '')}
      </h2>
    );
  } else if (line.startsWith('## ')) {
    return (
      <h3 key={index} style={{ marginTop: '24px', marginBottom: '10px' }}>
        {line.replace('## ', '')}
      </h3>
    );
  } else if (line.startsWith('### ')) {
    return (
      <h4 key={index} style={{ fontSize: '16px', marginTop: '18px', marginBottom: '8px' }}>
        {line.replace('### ', '')}
      </h4>
    );
  } else if (line === '---') {
    return <hr key={index} style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '28px 0' }} />;
  } else if (line.trim() === '') {
    return null;
  } else {
    return (
      <p key={index} style={{ marginBottom: '14px' }}>
        {line}
      </p>
    );
  }
}

export default function BlogPost() {
  const [match, params] = useRoute('/blog/:id');

  if (!match) {
    return null;
  }

  const postId = params?.id;
  const post = postId ? blogPostsData[postId] : undefined;

  if (!post) {
    return (
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <h1 style={{ marginBottom: '18px' }}>Post not found</h1>
        <Link href="/blog" style={{ fontSize: '15px', fontWeight: 500 }}>
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '64px' }}>
      <Link
        href="/blog"
        style={{ fontSize: '14px', fontWeight: 500, marginBottom: '28px', display: 'inline-block' }}
      >
        ← Back to Blog
      </Link>

      <article style={{ maxWidth: '68ch' }}>
        <h1 style={{ margin: '0 0 10px' }}>{post.title}</h1>
        <p className="mono-meta" style={{ marginBottom: '20px' }}>
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>

        <a
          href={post.paperLink}
          target="_blank"
          rel="noopener noreferrer"
          className="action-btn action-btn-sm"
          style={{ marginBottom: '32px' }}
        >
          Paper
        </a>

        <div>
          {post.content.split('\n').map((line: string, index: number) => renderLine(line, index))}
        </div>
      </article>
    </div>
  );
}
