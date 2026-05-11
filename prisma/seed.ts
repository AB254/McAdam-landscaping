import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  const hashedPassword = await bcrypt.hash('ChangeMe2024!', 12)
  await prisma.admin.upsert({
    where: { email: 'admin@mcadamlandscape.com' },
    update: {},
    create: {
      email: 'admin@mcadamlandscape.com',
      password: hashedPassword,
      name: 'Scott McAdam',
      role: 'admin',
    },
  })
  console.log('Admin user created')

  await prisma.heroSection.upsert({
    where: { id: 'default-hero' },
    update: {},
    create: {
      id: 'default-hero',
      label: 'EST. 1979 • FOREST PARK, ILLINOIS',
      heading: 'Landscapes That Stand The Test of Time',
      subheading: 'For 47 years, the McAdam family has transformed Chicago\'s outdoor spaces with designs that endure.',
      ctaPrimaryText: 'Schedule a Consultation',
      ctaPrimaryLink: '#contact',
      ctaSecondaryText: 'View Our Work',
      ctaSecondaryLink: '#portfolio',
      showBadge: true,
      badgeText: '5/5 on Houzz',
      isVisible: true,
    },
  })

  await prisma.socialProofBar.upsert({
    where: { id: 'default-social-proof' },
    update: {},
    create: {
      id: 'default-social-proof',
      description: 'Trusted by homeowners, businesses, and municipalities across Chicagoland for 47 years',
      isVisible: true,
    },
  })

  const stats = [
    { number: '47', label: 'Years of Excellence', icon: 'Calendar', sortOrder: 0 },
    { number: '1,000+', label: 'Projects Completed', icon: 'Hammer', sortOrder: 1 },
    { number: '5/5', label: 'Houzz Rating', icon: 'Star', sortOrder: 2 },
    { number: '54', label: 'Google Reviews', icon: 'MessageSquare', sortOrder: 3 },
  ]
  for (const stat of stats) {
    await prisma.statItem.create({ data: stat })
  }

  const services = [
    {
      title: 'Residential Design & Installation',
      slug: 'residential-design',
      shortDesc: 'From small gardens to complex installations — custom patios, pergolas, walkways, retaining walls, and complete landscape transformations.',
      fullDesc: 'Our residential design team works closely with homeowners to create outdoor spaces that reflect their vision and lifestyle. From intimate garden designs to expansive outdoor living areas, we handle every aspect of the project from concept through completion. Our services include garden design, patio installation, pergola construction, walkway creation, retaining wall engineering, and comprehensive landscape transformations.',
      iconName: 'Home',
      sortOrder: 0,
      isFeatured: true,
    },
    {
      title: 'Commercial Services',
      slug: 'commercial-services',
      shortDesc: 'Professional landscape management for commercial properties — seasonal color programs, property maintenance, and snow management.',
      fullDesc: 'We partner with commercial property owners and managers to maintain attractive, well-kept landscapes that enhance property value and create welcoming environments. Our commercial programs include seasonal color installations, comprehensive property maintenance, and reliable snow and ice management.',
      iconName: 'Building2',
      sortOrder: 1,
      isFeatured: true,
    },
    {
      title: 'Municipal Services',
      slug: 'municipal-services',
      shortDesc: 'Public space landscaping and maintenance for municipalities and government properties across the Chicago western suburbs.',
      fullDesc: 'McAdam has a long history of working with municipal governments to beautify and maintain public spaces. From parks and medians to government buildings and public facilities, we bring the same level of quality and attention to detail that defines all our work.',
      iconName: 'Landmark',
      sortOrder: 2,
      isFeatured: true,
    },
    {
      title: 'Landscape Maintenance',
      slug: 'landscape-maintenance',
      shortDesc: 'Comprehensive lawn care, seasonal cleanup, pruning, and ongoing landscape maintenance to keep your property looking its best.',
      fullDesc: 'Our maintenance programs are designed to protect your landscape investment and keep your property looking beautiful year-round. Services include regular lawn care, seasonal cleanups, expert pruning, fertilization programs, and irrigation management.',
      iconName: 'Scissors',
      sortOrder: 3,
      isFeatured: true,
    },
    {
      title: 'Snow & Ice Management',
      slug: 'snow-ice-management',
      shortDesc: 'Reliable commercial snow removal and ice management services to keep your property safe and accessible throughout winter.',
      fullDesc: 'Our snow and ice management team provides reliable, responsive service to commercial properties throughout the Chicago western suburbs. We offer comprehensive winter solutions including plowing, salting, sidewalk clearing, and 24/7 monitoring during storm events.',
      iconName: 'Snowflake',
      sortOrder: 4,
      isFeatured: true,
    },
    {
      title: 'Hardscape Installation',
      slug: 'hardscape-installation',
      shortDesc: 'Expert patio, stone work, and outdoor living space installation — creating beautiful, durable hardscape features that last.',
      fullDesc: 'Our hardscape team specializes in creating stunning outdoor living spaces using premium materials and time-tested installation techniques. From natural stone patios and brick walkways to retaining walls and outdoor kitchens, we build hardscape features that are both beautiful and built to last.',
      iconName: 'Layers',
      sortOrder: 5,
      isFeatured: true,
    },
    {
      title: 'Garden Center & Nursery',
      slug: 'garden-center',
      shortDesc: 'Visit our on-site garden center for quality plants, shrubs, trees, and expert advice from our knowledgeable staff.',
      fullDesc: 'Our garden center offers a carefully curated selection of quality plants, shrubs, trees, and gardening supplies. Our knowledgeable staff is always available to help you choose the right plants for your landscape and provide care guidance.',
      iconName: 'Flower2',
      sortOrder: 6,
      isFeatured: false,
    },
    {
      title: 'Seasonal Color Programs',
      slug: 'seasonal-color',
      shortDesc: 'Vibrant annual flower installations and seasonal color programs that keep your property looking fresh and inviting all year.',
      fullDesc: 'Our seasonal color programs bring year-round visual interest to your property with professionally designed annual flower installations. We handle design, installation, and maintenance of seasonal displays for both residential and commercial clients.',
      iconName: 'Palette',
      sortOrder: 7,
      isFeatured: false,
    },
  ]
  for (const service of services) {
    await prisma.service.create({ data: service })
  }
  console.log('Services created')

  await prisma.aboutSection.upsert({
    where: { id: 'default-about' },
    update: {},
    create: {
      id: 'default-about',
      label: 'OUR STORY',
      heading: 'A Family Legacy, Rooted in Excellence',
      bodyText: 'In 1979, brothers Scott and Rob McAdam founded McAdam Landscaping with a simple vision: to create outdoor spaces that stand the test of time. What began as a small family operation in Forest Park, Illinois has grown into one of the most trusted landscape firms in the Chicago western suburbs.\n\nFor over four decades, we\'ve stayed true to the values that built this company — outstanding service, unwavering quality, and genuine integrity. We develop relationships of mutual trust and respect with every client, and that begins with delivering results that exceed expectations.\n\nToday, McAdam Landscape Professionals serves residential homeowners, commercial properties, and municipal clients with the same hands-on, family-business approach that has defined us since day one.',
      bullets: [
        { icon: 'Check', text: 'Family-Owned Since 1979' },
        { icon: 'Check', text: 'Full Design-Build-Maintain Capability' },
        { icon: 'Check', text: 'Active Industry Board Members' },
      ],
      buttonText: 'Learn Our Full Story',
      buttonLink: '/about',
      isVisible: true,
    },
  })

  const testimonials = [
    {
      quote: 'McAdam Landscaping transformed our backyard into an absolute paradise. The attention to detail was incredible, and Scott personally oversaw every aspect of the project. We couldn\'t be happier with the results.',
      clientName: 'Jennifer & Mark Thompson',
      clientTitle: 'Residential Client',
      location: 'Oak Park, IL',
      rating: 5,
      source: 'Google',
      sortOrder: 0,
    },
    {
      quote: 'We\'ve worked with McAdam for over 15 years on our commercial properties. Their reliability, professionalism, and quality of work is unmatched. The seasonal color programs they design always receive compliments from our tenants.',
      clientName: 'Robert Chen',
      clientTitle: 'Property Manager',
      location: 'Western Springs, IL',
      rating: 5,
      source: 'Direct',
      sortOrder: 1,
    },
    {
      quote: 'The team at McAdam is incredibly knowledgeable. Their garden center staff helped us select the perfect plants for our shaded yard, and the installation crew was professional and efficient. True experts in their field.',
      clientName: 'Sarah Williams',
      clientTitle: 'Residential Client',
      location: 'River Forest, IL',
      rating: 5,
      source: 'Houzz',
      sortOrder: 2,
    },
  ]
  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial })
  }
  console.log('Testimonials created')

  const projects = [
    {
      title: 'Oak Park Estate Garden',
      slug: 'oak-park-estate-garden',
      category: 'Residential',
      location: 'Oak Park, IL',
      description: 'Complete landscape transformation of a historic Oak Park home, including a new patio, native plantings, and custom stone walkways.',
      isFeatured: true,
      sortOrder: 0,
    },
    {
      title: 'River Forest Outdoor Living',
      slug: 'river-forest-outdoor-living',
      category: 'Hardscape',
      location: 'River Forest, IL',
      description: 'Expansive outdoor living space with a natural stone patio, built-in fire pit, pergola, and landscape lighting.',
      isFeatured: true,
      sortOrder: 1,
    },
    {
      title: 'Hinsdale Commercial Complex',
      slug: 'hinsdale-commercial-complex',
      category: 'Commercial',
      location: 'Hinsdale, IL',
      description: 'Year-round landscape maintenance and seasonal color program for a premium commercial office complex.',
      isFeatured: true,
      sortOrder: 2,
    },
    {
      title: 'La Grange Perennial Garden',
      slug: 'la-grange-perennial-garden',
      category: 'Residential',
      location: 'La Grange, IL',
      description: 'Custom perennial garden design with four-season interest, integrated irrigation, and low-maintenance plantings.',
      isFeatured: true,
      sortOrder: 3,
    },
    {
      title: 'Brookfield Park Renovation',
      slug: 'brookfield-park-renovation',
      category: 'Commercial',
      location: 'Brookfield, IL',
      description: 'Municipal park renovation including new planting beds, walkway reconstruction, and seasonal flower displays.',
      isFeatured: true,
      sortOrder: 4,
    },
    {
      title: 'Elmhurst Paver Patio',
      slug: 'elmhurst-paver-patio',
      category: 'Hardscape',
      location: 'Elmhurst, IL',
      description: 'Custom paver patio with integrated seating wall, outdoor kitchen area, and landscape lighting design.',
      isFeatured: true,
      sortOrder: 5,
    },
  ]
  for (const project of projects) {
    await prisma.project.create({ data: project })
  }
  console.log('Projects created')

  await prisma.gardenCenterSection.upsert({
    where: { id: 'default-garden-center' },
    update: {},
    create: {
      id: 'default-garden-center',
      heading: 'Visit Our Garden Center',
      bodyText: 'Browse our curated selection of quality plants, shrubs, and trees. Our knowledgeable staff will help you find the perfect specimens for your landscape.',
      details: 'Located at our Forest Park facility\nOpen during business hours\nSeasonal availability — call ahead for specific plants',
      buttonText: 'Plan Your Visit',
      buttonLink: '/garden-center',
      isVisible: true,
    },
  })

  const serviceAreas = [
    'Forest Park', 'Oak Park', 'River Forest', 'Riverside',
    'Brookfield', 'La Grange', 'Western Springs', 'Hinsdale',
    'Elmhurst', 'Berwyn', 'Maywood', 'Cicero',
  ]
  for (let i = 0; i < serviceAreas.length; i++) {
    await prisma.serviceArea.create({
      data: { name: serviceAreas[i], sortOrder: i },
    })
  }

  await prisma.serviceAreaSection.upsert({
    where: { id: 'default-service-area-section' },
    update: {},
    create: {
      id: 'default-service-area-section',
      heading: 'Proudly Serving Chicago\'s Western Suburbs',
      isVisible: true,
    },
  })

  await prisma.ctaBanner.upsert({
    where: { id: 'default-cta' },
    update: {},
    create: {
      id: 'default-cta',
      heading: 'Let\'s Bring Your Vision to Life',
      subtext: 'Schedule a free consultation with our design team. We\'ll visit your property and create a custom plan.',
      buttonText: 'Request Your Free Consultation',
      buttonLink: '#contact',
      trustItems: ['Licensed & Insured', 'Family-Owned', 'Est. 1979'],
      isVisible: true,
    },
  })

  await prisma.contactInfo.upsert({
    where: { id: 'default-contact' },
    update: {},
    create: {
      id: 'default-contact',
      address: '2001 Des Plaines Ave, Forest Park, IL 60130',
      phone: '(708) 771-2299',
      email: 'info@mcadamlandscape.com',
      businessHours: [
        { day: 'Monday - Friday', hours: '9:00 AM — 5:00 PM' },
        { day: 'Saturday - Sunday', hours: 'Closed' },
      ],
      socialLinks: {
        instagram: 'https://instagram.com/mcadamlandscape',
        facebook: 'https://facebook.com/mcadamlandscape',
        houzz: 'https://houzz.com/pro/mcadamlandscape',
      },
      notificationEmail: 'scott@mcadamlandscape.com',
    },
  })

  await prisma.footerContent.upsert({
    where: { id: 'default-footer' },
    update: {},
    create: {
      id: 'default-footer',
      tagline: 'Transforming Chicago\'s Outdoor Spaces Since 1979',
      quickLinks: [
        { label: 'About Us', url: '/about' },
        { label: 'Services', url: '/services' },
        { label: 'Portfolio', url: '/portfolio' },
        { label: 'Garden Center', url: '/garden-center' },
        { label: 'Testimonials', url: '/testimonials' },
        { label: 'Contact', url: '/contact' },
      ],
      copyrightText: '© 2026 McAdam Landscape Professionals. All rights reserved.',
      showNewsletter: true,
    },
  })

  const navItems = [
    { label: 'Home', url: '/', sortOrder: 0 },
    { label: 'About', url: '/about', sortOrder: 1 },
    { label: 'Services', url: '/services', sortOrder: 2 },
    { label: 'Portfolio', url: '/portfolio', sortOrder: 3 },
    { label: 'Garden Center', url: '/garden-center', sortOrder: 4 },
    { label: 'Contact', url: '#contact', sortOrder: 5 },
  ]
  for (const item of navItems) {
    await prisma.navMenu.create({ data: item })
  }

  const seoPages = [
    { page: 'home', metaTitle: 'McAdam Landscape Professionals | Transforming Chicago\'s Outdoor Spaces Since 1979', metaDesc: 'Family-owned full-service landscape design, installation, and maintenance company serving Chicago\'s western suburbs for over 47 years.' },
    { page: 'about', metaTitle: 'About Us | McAdam Landscape Professionals', metaDesc: 'Founded in 1979 by brothers Scott and Rob McAdam. Learn about our 47-year legacy of landscape excellence in Chicago\'s western suburbs.' },
    { page: 'services', metaTitle: 'Our Services | McAdam Landscape Professionals', metaDesc: 'Full-service landscape solutions: residential design, commercial maintenance, hardscaping, snow removal, and more.' },
    { page: 'portfolio', metaTitle: 'Our Work | McAdam Landscape Professionals', metaDesc: 'Browse our portfolio of residential, commercial, and municipal landscape projects across Chicago\'s western suburbs.' },
    { page: 'garden-center', metaTitle: 'Garden Center | McAdam Landscape Professionals', metaDesc: 'Visit our Forest Park garden center for quality plants, shrubs, trees, and expert gardening advice.' },
    { page: 'contact', metaTitle: 'Contact Us | McAdam Landscape Professionals', metaDesc: 'Get in touch for a free consultation. Located at 2001 Des Plaines Ave, Forest Park, IL 60130. Call (708) 771-2299.' },
  ]
  for (const seo of seoPages) {
    await prisma.seoSettings.create({ data: seo })
  }

  await prisma.generalSettings.upsert({
    where: { id: 'default-settings' },
    update: {},
    create: {
      id: 'default-settings',
      siteName: 'McAdam Landscape Professionals',
      siteTagline: 'Transforming Chicago\'s Outdoor Spaces Since 1979',
      primaryColor: '#1a3c0a',
      secondaryColor: '#5c4a2a',
      accentColor: '#c5a55a',
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
