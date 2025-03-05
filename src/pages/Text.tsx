import VerticalSnapSection from "@/components/old/VerticalSnapSection";

export default function Test() {
  return (
    <>
      <div className="h-200 w-10 border-1" />
      <VerticalSnapSection>
        <div className="bg-green-300 text-7xl text-orange-300">Hello</div>
        <div className="bg-green-300 text-7xl text-orange-300">Beautiful</div>

        <div className="bg-green-300 text-7xl text-orange-300">World</div>

        <div className="bg-green-300 text-7xl text-orange-300">Of Code.</div>
      </VerticalSnapSection>
    </>
  );
}
