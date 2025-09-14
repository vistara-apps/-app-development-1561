export const mockDeals = [
  {
    dealId: "1",
    title: "Notion Pro - Productivity Workspace",
    description: "All-in-one workspace for notes, tasks, wikis, and databases. Perfect for teams and individuals looking to organize their work.",
    originalPrice: 96,
    discountedPrice: 48,
    url: "https://notion.so",
    category: "Productivity",
    provider: "Notion",
    expiryDate: "2024-02-15",
    tags: ["productivity", "collaboration", "notes"],
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center"
  },
  {
    dealId: "2",
    title: "Figma Professional",
    description: "Collaborative design tool for UI/UX designers. Create, prototype, and collaborate in real-time.",
    originalPrice: 144,
    discountedPrice: 72,
    url: "https://figma.com",
    category: "Design",
    provider: "Figma",
    expiryDate: "2024-02-20",
    tags: ["design", "ui", "collaboration"],
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=64&h=64&fit=crop&crop=center"
  },
  {
    dealId: "3",
    title: "GitHub Copilot",
    description: "AI-powered code completion tool that helps you write code faster and with fewer errors.",
    originalPrice: 120,
    discountedPrice: 60,
    url: "https://github.com/features/copilot",
    category: "Development",
    provider: "GitHub",
    expiryDate: "2024-02-25",
    tags: ["ai", "coding", "development"],
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=64&h=64&fit=crop&crop=center"
  },
  {
    dealId: "4",
    title: "Mailchimp Pro",
    description: "Advanced email marketing platform with automation, segmentation, and analytics.",
    originalPrice: 300,
    discountedPrice: 150,
    url: "https://mailchimp.com",
    category: "Marketing",
    provider: "Mailchimp",
    expiryDate: "2024-02-18",
    tags: ["email", "marketing", "automation"],
    imageUrl: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=64&h=64&fit=crop&crop=center"
  },
  {
    dealId: "5",
    title: "Slack Business+",
    description: "Advanced team communication platform with unlimited message history and guest access.",
    originalPrice: 180,
    discountedPrice: 90,
    url: "https://slack.com",
    category: "Communication",
    provider: "Slack",
    expiryDate: "2024-02-22",
    tags: ["communication", "team", "collaboration"],
    imageUrl: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=64&h=64&fit=crop&crop=center"
  },
  {
    dealId: "6",
    title: "Canva Pro",
    description: "Professional design platform with premium templates, stock photos, and brand kit features.",
    originalPrice: 120,
    discountedPrice: 60,
    url: "https://canva.com",
    category: "Design",
    provider: "Canva",
    expiryDate: "2024-02-28",
    tags: ["design", "graphics", "templates"],
    imageUrl: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=64&h=64&fit=crop&crop=center"
  }
]

export const mockBundles = [
  {
    bundleId: "bundle-1",
    name: "AI Content Creation Starter Pack",
    description: "Everything you need to create amazing content with AI assistance. Perfect for bloggers, marketers, and content creators.",
    discountPercentage: 35,
    includedDeals: [
      {
        title: "Jasper AI Pro",
        originalPrice: 120,
        discountedPrice: 60
      },
      {
        title: "Grammarly Business",
        originalPrice: 180,
        discountedPrice: 90
      },
      {
        title: "Canva Pro",
        originalPrice: 120,
        discountedPrice: 60
      },
      {
        title: "Unsplash+",
        originalPrice: 60,
        discountedPrice: 30
      }
    ]
  },
  {
    bundleId: "bundle-2",
    name: "DevOps Essentials Bundle",
    description: "Complete toolkit for modern development and deployment. Streamline your development workflow with these essential tools.",
    discountPercentage: 40,
    includedDeals: [
      {
        title: "GitHub Copilot",
        originalPrice: 120,
        discountedPrice: 60
      },
      {
        title: "Vercel Pro",
        originalPrice: 240,
        discountedPrice: 120
      },
      {
        title: "MongoDB Atlas",
        originalPrice: 180,
        discountedPrice: 90
      },
      {
        title: "Sentry Business",
        originalPrice: 300,
        discountedPrice: 150
      }
    ]
  },
  {
    bundleId: "bundle-3",
    name: "Early-Stage Marketing Toolkit",
    description: "Launch and grow your startup with this comprehensive marketing stack. From email campaigns to social media management.",
    discountPercentage: 45,
    includedDeals: [
      {
        title: "Mailchimp Pro",
        originalPrice: 300,
        discountedPrice: 150
      },
      {
        title: "Buffer Business",
        originalPrice: 120,
        discountedPrice: 60
      },
      {
        title: "Google Workspace",
        originalPrice: 180,
        discountedPrice: 90
      },
      {
        title: "Calendly Professional",
        originalPrice: 96,
        discountedPrice: 48
      }
    ]
  }
]

export const mockReviews = [
  {
    reviewId: "review-1",
    dealId: "1",
    userId: "user-1",
    rating: 5,
    comment: "Notion Pro has completely transformed how I organize my projects. The discount made it even better value. Highly recommended for anyone looking to streamline their workflow.",
    timestamp: "2024-01-15T10:30:00Z"
  },
  {
    reviewId: "review-2",
    dealId: "2",
    userId: "user-2",
    rating: 4,
    comment: "Great design tool with excellent collaboration features. The discounted price made it accessible for our small startup. Only minor complaint is the learning curve.",
    timestamp: "2024-01-14T15:45:00Z"
  },
  {
    reviewId: "review-3",
    dealId: "3",
    userId: "user-3",
    rating: 5,
    comment: "GitHub Copilot is a game-changer for development productivity. The AI suggestions are surprisingly accurate and save hours of coding time.",
    timestamp: "2024-01-13T09:20:00Z"
  },
  {
    reviewId: "review-4",
    dealId: "4",
    userId: "user-4",
    rating: 4,
    comment: "Solid email marketing platform. The automation features are powerful and the analytics are detailed. Worth every penny, especially at this discounted rate.",
    timestamp: "2024-01-12T14:15:00Z"
  },
  {
    reviewId: "review-5",
    dealId: "1",
    userId: "user-5",
    rating: 5,
    comment: "Been using Notion for 6 months now. The templates and database features are incredibly versatile. This deal is a steal!",
    timestamp: "2024-01-11T11:30:00Z"
  }
]

export const mockSpotlights = [
  {
    id: "spotlight-1",
    expertName: "Sarah Chen",
    expertise: "Former VP of Growth at TechStars",
    dealTitle: "Notion Pro Annual Plan",
    recommendation: "I've used dozens of productivity tools, and Notion stands out for its flexibility. At 50% off, this is the best value proposition I've seen all year. Perfect for scaling teams.",
    originalPrice: 96,
    discountedPrice: 48,
    rating: 4.9,
    date: "January 15, 2024"
  },
  {
    id: "spotlight-2",
    expertName: "Marcus Rodriguez",
    expertise: "Founder of 3 successful SaaS companies",
    dealTitle: "GitHub Copilot Business",
    recommendation: "As someone who's built multiple development teams, I can confidently say Copilot reduces onboarding time by 40%. This pricing makes it a no-brainer for any serious development team.",
    originalPrice: 120,
    discountedPrice: 60,
    rating: 4.8,
    date: "January 12, 2024"
  },
  {
    id: "spotlight-3",
    expertName: "Lisa Park",
    expertise: "Marketing Director at Y Combinator",
    dealTitle: "Mailchimp Pro Bundle",
    recommendation: "Email marketing remains one of the highest ROI channels. Mailchimp's segmentation and automation at this price point is exceptional value for early-stage companies.",
    originalPrice: 300,
    discountedPrice: 150,
    rating: 4.7,
    date: "January 10, 2024"
  },
  {
    id: "spotlight-4",
    expertName: "David Kim",
    expertise: "Senior Designer at Airbnb",
    dealTitle: "Figma Professional Plan",
    recommendation: "Figma has revolutionized our design process. The real-time collaboration features alone justify the cost. At 50% off, this is the perfect time for teams to upgrade.",
    originalPrice: 144,
    discountedPrice: 72,
    rating: 4.9,
    date: "January 8, 2024"
  }
]