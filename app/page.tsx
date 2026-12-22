import {
  Hero,
  Workflow,
  Capabilities,
  Frameworks,
  Teams,
  Integrations,
  Trust,
  FaqAndCta,
} from "@/components/home";

export default function Home() {
  return (
    <main>
      <Hero />
      <Workflow />
      <Capabilities />
      <Frameworks />
      <Teams />
      <Integrations />
      <Trust />
      <FaqAndCta />
    </main>
  );
}
