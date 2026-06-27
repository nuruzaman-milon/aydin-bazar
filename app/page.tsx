import { StickyHeader } from '@/components/sections/StickyHeader'
import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturedCategories } from '@/components/sections/FeaturedCategories'
import { TopSellingProducts } from '@/components/sections/TopSellingProducts'
import { FlashSale } from '@/components/sections/FlashSale'
import { PremiumCosmetics } from '@/components/sections/PremiumCosmetics'
import { PremiumFoodItems } from '@/components/sections/PremiumFoodItems'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { CustomerTestimonials } from '@/components/sections/CustomerTestimonials'
import { NewsletterSignup } from '@/components/sections/NewsletterSignup'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="w-full">
      <StickyHeader />
      <HeroSection />
      <FeaturedCategories />
      <TopSellingProducts />
      <FlashSale />
      <PremiumCosmetics />
      <PremiumFoodItems />
      <WhyChooseUs />
      <CustomerTestimonials />
      <NewsletterSignup />
      <Footer />
    </main>
  )
}
