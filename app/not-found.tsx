import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="pad flex min-h-[80svh] flex-col items-start justify-center pt-32">
      <h1 className="t1">Page not found</h1>
      <Button href="/" className="mt-10">Go home</Button>
    </div>
  );
}
