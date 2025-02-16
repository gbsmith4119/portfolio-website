export default function Home() {
  return (
    <>
      {/* Hero: CTA */}
      <section className="bg-light-purple h-screen w-full flex items-center justify-left">
        <div className="flex-co pl-10 sm:pl-30 mr-10">
          <h2>Be the</h2>
          {/* TODO: Add animation */}
          <h1 className="text-purple-600">Animator,</h1>
          <h2>You Want to Be</h2>
          <div className="flex-wrap justify-center gap-4 pt-10 space-x-2 space-y-2">
            <button className="hover:bg-purple-500">Our Show</button>
            <button className="hover:bg-purple-500">Support Us</button>
          </div>
        </div>
      </section>

      {/* Show: Goals, characters, story */}
      <section className="bg-white h-screen w-full">
        <h2>Connected</h2>
      </section>

      {/* Studio: Goals, story, team, */}
      {/* You: */}
    </>
  );
}
