import MemorableMoments from "@/components/MemorableMoments2/MemorableMoments2";
import WhyMe from "@/components/WhyMe/WhyMe";
import Projects from "@/components/Projects/Projects";
// import CaseStudies2 from "@/components/CaseStudies2/CaseStudies2";
import Writings from "@/components/Writings/Writings";
import Introduction from "@/components/Introduction/Introduction";
import PortfolioProjects from "@/components/PortfolioProjects/PortfolioProjects";
import { projectItems } from "@/components/PortfolioProjects/projectItems";
import { getProjectImages } from "@/components/PortfolioProjects/projectImages";
import { getGalleryThumbnails } from "@/components/DesignGallery/galleryData";
import Footer from "@/components/Footer/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SectionIndicator from "@/components/SectionIndicator/SectionIndicator";
import typography from "./homeTypography.module.css";

export default function Page() {
  return (
    <main className={typography.page}>
      <ScrollReveal />
      <SectionIndicator />
      <Introduction />
      <MemorableMoments />
      <WhyMe />
      <Projects />
      {/* <CaseStudies2 /> */}
      <Writings />
      <PortfolioProjects projects={getProjectImages(projectItems)} thumbnails={getGalleryThumbnails()} />
      <Footer />
    </main>
  );
}
