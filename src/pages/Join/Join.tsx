import BulletList from "@/components/BulletList";

export default function Join() {
  return (
    <section>
      <h2 className="pt-10">Partner with Us While We Grow This Project!</h2>
      <BulletList
        titleClassName=""
        allowMultiple={true}
        items={[
          { title: "Work on an Elite Team", content: <>We gather a diverse group of motivated people, and aim to build a healthy workspace where we can learn and grow.</> },
          { title: "Use our following to grow your own", content: "" },
          { title: "Keep 100% of the content you create, rights and all.", content: "" },
          { title: "Automatically get licensing to use our characters for your benefit", content: "" },
          { title: "Divided profits and a portion of raised funds", content: "" },
        ]}
      />

      <h2 className="text-4xl font-semibold pt-10">What We Get:</h2>
      <BulletList
        items={[
          { title: "Awesome people to help us build this project", content: "" },
          { title: "Exposure through your fan base – creators supporting creators", content: "" },
          { title: "The ability to use your work in the show, with full credit", content: "" },
          { title: "Potential future hires once this project is funded and if you're willing to stay", content: "" },
        ]}
      />
    </section>
  );
}
