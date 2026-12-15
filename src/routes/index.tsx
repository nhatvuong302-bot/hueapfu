import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/apfu/Navbar";
import { Hero } from "@/components/apfu/Hero";
import { About, Criteria, Faq, Format, Rules, Timeline } from "@/components/apfu/Sections";
import { RegisterForm } from "@/components/apfu/RegisterForm";
import { Footer, Organizers } from "@/components/apfu/Footer";

const title = "HUE APFU | AI & Digital Challenge";
const description =
  "HUE APFU – cuộc thi Trí tuệ nhân tạo và Công nghệ số dành cho sinh viên, Trường Đại học Kinh tế, Đại học Huế. Vượt qua giới hạn – Khám phá chân trời số.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="isolate min-h-screen overflow-x-hidden bg-background">
      <div className="apfu-sky pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="apfu-stars" />
        <span className="apfu-meteor" />
        <span className="apfu-meteor" />
        <span className="apfu-meteor" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Format />
        <Rules />
        <Criteria />
        <Timeline />
        <Faq />
        <RegisterForm />
        <Organizers />
      </main>
      <Footer />
    </div>
  );
}
