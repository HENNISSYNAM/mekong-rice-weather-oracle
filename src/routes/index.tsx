import { createFileRoute } from "@tanstack/react-router";

import { Footer, Header } from "@/components/landing/Chrome";
import { ForecastReplay, RecordTable, ZoomCarousel } from "@/components/landing/Interactive";
import {
  Asia,
  Challenge,
  Hero,
  Mission,
  Network,
  Roadmap,
  Sources,
  System,
  Team,
} from "@/components/landing/Sections";

const title = "Mekong Rice Weather Oracle · NUTRIX AI Bản Sao Số AI for salinity";
const description =
  "An AI Digital Twin (Bản Sao Số AI) that forecasts river salinity 72 hours ahead in the Hàm Luông and Cổ Chiên estuaries of the Mekong Delta, so sluice gates take in fresh water for rice.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/img/hero-mekong-aerial.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#050606" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Challenge />
        <Network />
        <ForecastReplay />
        <RecordTable />
        <ZoomCarousel />
        <System />
        <Asia />
        <Roadmap />
        <Team />
        <Sources />
      </main>
      <Footer />
    </>
  );
}
