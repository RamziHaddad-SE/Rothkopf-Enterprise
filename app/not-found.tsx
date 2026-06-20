import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[70vh] flex-col items-center justify-center pt-32 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[400px] bg-grid-fade opacity-60" />
      <p className="font-display text-[7rem] font-bold leading-none text-gradient sm:text-[10rem]">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        This page took a different path.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        The page you're looking for doesn't exist or has moved. Let's get you
        back to somewhere brilliant.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" withArrow>
          Back to home
        </ButtonLink>
        <ButtonLink href="/portfolio" variant="secondary">
          View our work
        </ButtonLink>
      </div>
    </section>
  );
}
