import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import HomeBanner from "@/components/home/home-banner";
import HomeSectionMitosFakta from "@/components/home/home-section-mitosfakta";
import HomeSectionArticles from "@/components/home/home-section-articles";
import HomeSectionVideos from "@/components/home/home-section-videos";
import HomeCTA from "@/components/home/home-cta";
import { HomeMotionConfig } from "@/components/home/home-motion";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header mode="public" />
      <HomeMotionConfig>
        <main className="flex-1">
          <HomeBanner mode="public" />
          <HomeSectionMitosFakta />
          <HomeSectionArticles />
          <HomeSectionVideos />
          <HomeCTA />
        </main>
      </HomeMotionConfig>
      <Footer />
    </div>
  );
}
