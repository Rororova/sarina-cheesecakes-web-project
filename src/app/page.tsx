import { Header, Hero, Featured, About, Menu, TextDivider, Reviews, CTA, Footer } from '@/components';
import { getMenuItems, getSiteContent, getReviews } from '@/lib/api';

export default async function Home() {
  // Fetch data from API (with fallbacks built into API functions)
  const [menuItems, reviews, siteContent] = await Promise.all([
    getMenuItems(),
    getReviews(),
    getSiteContent(),
  ]);

  return (
    <div className="min-h-screen bg-[#2a0a10]">
      <Header />

      <Hero
        title={siteContent.hero?.title}
        subtitle={siteContent.hero?.subtitle}
        location={siteContent.hero?.location}
      />

      <Menu items={menuItems} />

      <Featured />

      <About />

      <TextDivider />

      <Reviews reviews={reviews} />

      <CTA
        title={siteContent.cta?.title}
        subtitle={siteContent.cta?.subtitle}
        buttonText={siteContent.cta?.buttonText}
      />

      <Footer />
    </div>
  );
}
