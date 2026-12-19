import nextMDX from '@next/mdx'
import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The repository maintains its own AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  images: {
    qualities: [75, 90],
  },
}

// Keep plugin functions in the MDX loader rather than passing them to Turbopack.
const mdxPlugin = (name) =>
  fileURLToPath(new URL(`./src/lib/mdx/${name}.mjs`, import.meta.url))

const withMDX = nextMDX({
  extension: /\.mdx$/,
  options: {
    recmaPlugins: [mdxPlugin('import-images')],
    rehypePlugins: [
      [
        mdxPlugin('wrap-typography'),
        {
          node: { type: 'mdxJsxFlowElement', name: 'Typography' },
          start: ':root > :not(mdxJsxFlowElement)',
          end: ':root > mdxJsxFlowElement',
        },
      ],
    ],
    remarkPlugins: [
      'remark-gfm',
      'remark-unwrap-images',
      mdxPlugin('work-layout'),
    ],
  },
})

export default withMDX(nextConfig)
