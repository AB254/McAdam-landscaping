import 'dotenv/config'
import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

async function main() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
  const prisma = new PrismaClient({ adapter })

  const articles = [
    {
      title: 'Quality Landscaping Grows Enjoyment & ROI',
      slug: 'quality-landscaping-grows-enjoyment-roi',
      excerpt: 'While home improvement projects usually focus on interior design, your landscaping provides one of the highest returns on investment.',
      content: `Over the past 12 months, my wife and I have pondered countless projects to improve our home, whether to add to our enjoyment or improve its value.

While home improvement projects usually focus on interior design or structural elements, your landscaping is often overlooked. Updating and upgrading the interior is important to maximize value, but among all improvement projects, landscaping provides one of the highest returns on investment.

Studies highlighted in publications like Realtor magazine find that "well-landscaped and manicured homes can increase selling prices by up to 15% over comparable homes with average landscapes." Not only does your home's value increase, but dollar-for-dollar, you can expect (in most cases) a 100% return on your investment.

Some key factors:

- Does its design complement your home's features? Purpose is crucial — landscaping is more than just putting plants in the ground. Your landscape should complement your home's architectural and design elements.
- The size of plants and level of maintenance. More mature plantings and having well-manicured turf, mature trees, sharp bed edges, and shrubs will especially add value.
- Keeping in mind that "your landscape is always either flourishing or faltering." To stay healthy (and valuable), it requires ongoing care and proper maintenance.

Quality landscaping is not an either-or proposition — 2021 can be your year to grow enjoyment of your home, while laying the groundwork for a strong return on investment.`,
      coverImage: '/images/news/landscaping-roi.jpg',
      author: 'McAdam Landscaping',
      isPublished: true,
      publishedAt: new Date('2021-04-01'),
    },
    {
      title: 'Your 5-Step Plan to Spring Into Action',
      slug: 'your-5-step-plan-to-spring-into-action',
      excerpt: 'The winter season is halfway through, making it an ideal time to commence landscape planning. Here is a structured approach.',
      content: `The winter season is halfway through, making it an ideal time to commence landscape planning. Here is a structured approach:

Step 1 — Dream: What does your dream landscape look like? A great landscape extends your living space to the outdoors.

Step 2 — Prepare: Evaluate the current land by identifying elements to retain, modify, or remove.

Step 3 — Design: Consider the complete space cohesively rather than placing plantings haphazardly, even when working incrementally.

Step 4 — Visualize: From inside your home, visualize how these plans would take shape. Gaze out your windows and see that soon-to-be beautified landscape.

Step 5 — Execute: Begin installation after finalizing the design.

Our full team of landscape designers and a landscape architect are ready to help transform your dreams into reality.

Originally published in the Wednesday Journal of Oak Park and River Forest, Forest Park Review, and Riverside-Brookfield Landmark.`,
      coverImage: '/images/news/spring-planning.jpg',
      author: 'McAdam Landscaping',
      isPublished: true,
      publishedAt: new Date('2021-03-07'),
    },
    {
      title: 'Ready for Snow Season? We Are!',
      slug: 'ready-for-snow-season-we-are',
      excerpt: 'With the prospect of snow looming, what are you really paying for in your snow and ice management contract?',
      content: `With the prospect of snow looming for the next 100-plus days, what are you really paying for in your snow and ice management contract?

The first, and most obvious, is the service provided when winter weather occurs. However, that is only a fraction of the equation. Many companies are in a "race to the bottom" to acquire contracts with aggressively low pricing.

So, what is this other, and larger, part of the equation? A constant state of readiness — months of planning for routing, staffing, material allocation, and equipment preparation take place to ensure that winter weather events are reliably serviced.

Readiness is being available 24 hours per day, seven days per week (including all holidays). Readiness is showing up when we say we will. Readiness is communicating impending weather hours, if not days, in advance. Readiness is a promise to our customers.

Since 1980, across 400 square miles of Chicagoland, we have striven to be one of the most reliable and professional snow and ice management service providers in the region. And with that goal, our management services continue to go beyond just responding to a winter weather event.

While some independent contractors may "plow snow," it takes a well-designed operation to manage it effectively.

Originally published in the December 16, 2020 edition of the Wednesday Journal of Oak Park and River Forest, the Forest Park Review, and the Riverside-Brookfield Landmark.`,
      coverImage: '/images/news/snow-season.jpg',
      author: 'McAdam Landscaping',
      isPublished: true,
      publishedAt: new Date('2021-01-07'),
    },
  ]

  for (const article of articles) {
    await prisma.newsPost.upsert({
      where: { slug: article.slug },
      update: {},
      create: article,
    })
    console.log('Created:', article.title)
  }

  await prisma.$disconnect()
}

main().catch((e) => { console.error(e); process.exit(1) })
