# AAJ Music

Website for Alex Alessandroni Jr., a pianist, composer, arranger and musical director. It's a static [Astro](https://astro.build) site styled with Tailwind CSS and hosted on Cloudflare Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Editing content

All of the content lives in `src/data/`, so editing it doesn't involve any components:

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | Name, bio/story, social links, album videos, gallery clips, lessons copy, image URLs |
| `src/data/credits.ts` | Tours, TV appearances, studio credits (counts update automatically) |

## Deploy (Cloudflare Pages)

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick `Neo-Land/AAJMusic`.
2. Use these build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`.
3. Once the domain is bought, add it under **Custom domains**, then update `SITE_URL` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Still to do before launch

- [ ] Download the Wix-hosted images into `src/assets/` (they're hotlinked for now) and use `astro:assets` for optimisation.
- [ ] Upload the six Wix-hosted performance clips to YouTube and set `youtubeId` in `performanceClips`.
- [ ] Get more and better photos from Alex.
- [ ] Have Alex confirm the studio credit pairings in `credits.ts` (the old site's columns didn't line up).
- [ ] Decide on contact: an email address, or a form via a Pages Function.
- [ ] Add a 1200×630 `public/og.jpg` for social sharing previews.
