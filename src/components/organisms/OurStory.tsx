import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { ourStory } from "@/data/about";

export function OurStory() {
  return (
    <Container className="mt-16 lg:mt-24">
      <Heading size="display" className="text-center xl:text-[6rem]">
        Nuestra Historia
      </Heading>
      <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {ourStory.map((paragraphs) => (
          <div
            key={paragraphs[0]}
            className="space-y-6 rounded-card border border-line bg-surface p-6 text-copy lg:px-10 lg:py-12"
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
    </Container>
  );
}
