import dynamic from "next/dynamic";

const LandingPage = dynamic(() => import("@/components/marketing/LandingPage"), {
  ssr: false,
});

export default function RootPage() {
  return <LandingPage />;
}
