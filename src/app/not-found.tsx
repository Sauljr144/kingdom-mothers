import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";

export default function NotFound() {
  return (
    <main>
      <Container className="py-32 text-center">
        <Heading level={1} size="display">No encontramos esta página</Heading>
        <p className="mt-4 text-copy">Es posible que el enlace haya cambiado.</p>
        <ButtonLink href="/" className="mt-8">Volver al inicio</ButtonLink>
      </Container>
    </main>
  );
}
