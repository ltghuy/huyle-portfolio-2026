import PortfolioApp from "@/PortfolioApp";

export default function Home() {
  // The original prototype mounted into <div id="root">; the global stylesheet
  // still targets #root for full-viewport sizing, so we preserve that wrapper.
  return (
    <div id="root">
      <PortfolioApp />
    </div>
  );
}
