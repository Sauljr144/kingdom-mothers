import { Heading } from "@/components/atoms/Heading";
import { TexturedSection } from "@/components/molecules/TexturedSection";
import { TopicCard } from "@/components/molecules/TopicCard";
import { topics } from "@/data/home";

export function TopicsSection() {
  return (
    <TexturedSection>
      <div className="px-5 text-center">
        <Heading size="display">Recursos y Seminarios</Heading>
        <p className="font-heading text-lead">Aprende, Crece, Comparte</p>
      </div>
      <ul className="mt-10 grid gap-6 px-5 sm:grid-cols-2 sm:px-8 xl:grid-cols-4 2xl:gap-10 2xl:px-14">
        {topics.map((topic) => (
          <li key={topic.title}>
            <TopicCard {...topic} />
          </li>
        ))}
      </ul>
    </TexturedSection>
  );
}
