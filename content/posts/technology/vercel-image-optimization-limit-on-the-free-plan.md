---
title: "Vercel Said My Free Image Quota Was Full. I Fixed the Wrong Site First"
excerpt: "Vercel's free plan includes 5,000 image transformations a month, and in December my sites used them all. I changed the site with the loosest settings. The usage chart later showed that another site had used 72% of the quota, and that two thirds of it went in a single day."
date: "2026-12-22"
updatedAt: "2026-12-22"
author: "Canberk Yıldız"
coverImage: "https://images.pexels.com/photos/8113890/pexels-photo-8113890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
coverCaption: "Pictured: film negatives on a light table, not photos from the sites in this article."
tags: ["Vercel", "Next.js", "image optimization", "web development", "free hosting"]
---

On 11 December, Vercel emailed to say that my account had used 75% of its free image allowance for the month. About 28 hours later a second email said 100%. I run several small sites on that one account, and neither email said which of them was responsible.

I guessed, changed the settings on one site and moved on. Eight days later I opened the right chart, and the guess turned out to be wrong.

## What the Limit Counts

Next.js sites on Vercel can have their photos resized on request, so that a phone doesn't download a picture made for a large monitor. Each time Vercel makes one of those resized copies, it counts as a transformation. The free Hobby plan [includes 5,000 a month](https://vercel.com/docs/image-optimization/limits-and-pricing).

The number to watch is not how many photos you have, but how many sizes each one can be requested in. [Next.js offers 15 widths by default](https://nextjs.org/docs/app/api-reference/components/image): eight for large images and seven for small ones. A stored copy is reused, so a repeat visit costs nothing. A new width does count, and so does [a stored copy that has expired](https://vercel.com/docs/image-optimization) and has to be made again.

## What Happens at 100%

Less than the email's subject line, "Upgrade now to avoid service disruption", suggests:

- **Stored photos keep loading.** Vercel says copies it has [already made continue to work](https://vercel.com/docs/image-optimization/limits-and-pricing).
- **New sizes fail.** They return a 402 error, and the visitor sees the photo's alt text instead.
- **The sites stay up.** The email said my projects would not be paused, and Vercel's documentation says there is no charge for going over.

There is no fixed reset date. The Hobby plan has no billing cycle, and Vercel says that in most cases you [wait until 30 days have passed](https://vercel.com/docs/plans/hobby). When I tested my recipe site on 22 December, ten days after the second email, it was producing new copies again.

## The Fix I Made First

On 14 December I compared the image settings of my sites. Three already limited themselves to seven widths and kept each copy for 31 days.

The recipe site had no image settings at all, so it was using the defaults: 15 widths, and a minimum lifetime of four hours. It looked guilty, and I gave it this:

```ts
images: {
  formats: ["image/webp"],
  deviceSizes: [640, 828, 1200, 1920],
  imageSizes: [128, 256, 384],
  qualities: [75],
  minimumCacheTTL: 2678400, // 31 days
},
```

One detail matters if you do this while over the limit. All seven widths come from the default list, so copies that already existed could still be used. A width the site had never offered would have needed new transformations, which is exactly what I had run out of.

## Why It Was the Wrong Site

Vercel's dashboard can split the quota by site, even on the free plan. Open **Usage**, then the **Image Transformations** chart, and [select **Projects**](https://vercel.com/docs/image-optimization/managing-image-optimization-costs). I set the dates to 12 November to 12 December, the 30 days before the second email.

I also counted every photo and width that each site's live pages offer, which gives the number of copies Vercel would make if each one were requested once:

| Site | Possible copies | Used |
|---|---|---|
| Cat atlas, 430 photos | 2,642 | 3,635 |
| Pharmacy finder, 35 photos | 231 | 466 |
| Recipes, 14 photos | 210 | 420 |
| Pet adoption, 29 photos | 203 | 371 |
| Vending calculator, 6 photos | 60 | 113 |

The recipe figure uses the 15 default widths it still had at the time. InfoDaily used nine. The cat atlas alone took 72% of the quota, and the site I had fixed took 8%. My change cuts its possible copies from 210 to 98, which is a small saving against a limit of 5,000.

The four-hour theory was wrong too. That default applies to [images loaded from another server](https://vercel.com/docs/image-optimization). The recipe photos are files inside the project, and Vercel stores those for up to 31 days. The copies I checked on 22 December had been made on 7 December, a week before I touched the settings.

## Two Thirds of It Went in One Day

I had pictured visitors slowly using up the quota. The daily chart shows something else: 3,286 transformations on 20 November, almost nothing for two weeks, then another run that ended on 12 December, when the limit was reached.

The figure for 20 November is exactly what you get by adding the possible copies of the four larger sites: 2,642, 231, 210 and 203. Every photo was requested once at every width it is offered in.

People don't browse like that. A browser picks one width for the screen it is on, so I take this to be an automated visitor collecting every image address on the page. The **Regions** view points the same way: all but seven of the 5,014 transformations went through Vercel's Cleveland location, while requests from my own computer show up under Frankfurt. The chart doesn't say who it was, and I haven't found out.

It also doesn't explain why the December run needed new copies of photos that had been resized two to three weeks earlier. The same photo and width can be stored more than once, because the [stored copy also depends on the formats a visitor accepts](https://vercel.com/docs/image-optimization). That may be the reason, but I can't confirm it.

I managed to repeat the effect by accident. While checking the recipe site I ran a script that asked for all 98 of its copies, and the chart rose by 98.

## Work Out What One Full Visit Would Cost

One pass over all my sites costs more than 3,200 transformations, so two in a month are enough to break a limit of 5,000. That is the number I should have started with. If you get the same email:

1. **Open the Projects view** and see which site is using the quota.
2. **Look at the daily bars.** A few tall ones suggest a bot. A steady level suggests real visitors, or copies that expire too soon.
3. **Multiply photos by widths** for the site at the top. For my atlas, 430 photos at four widths would be at most 1,720 copies instead of 2,642.
4. **Check where the photos live.** For images on another server, Vercel keeps a copy for the source's own cache time or your `minimumCacheTTL`, whichever is longer. It advises 31 days only if [every image can stay unchanged that long](https://vercel.com/docs/image-optimization/managing-image-optimization-costs).
5. **Keep to widths the site already offers** while you are over the limit, and skip resizing for icons under 10 KB, SVG files and animated GIFs, as Vercel suggests.

The recipe site's new settings are still worth having. They were just the answer to a question I hadn't checked.

**Sources**

- [Vercel: Image Optimization limits and pricing](https://vercel.com/docs/image-optimization/limits-and-pricing)
- [Vercel: Image Optimization](https://vercel.com/docs/image-optimization)
- [Vercel: Managing usage and costs](https://vercel.com/docs/image-optimization/managing-image-optimization-costs)
- [Vercel: Hobby plan](https://vercel.com/docs/plans/hobby)
- [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image)
- The author's own Vercel account: two emails dated 11 and 12 December 2026, and the usage charts and a count of the live sites, both read on 22 December 2026
