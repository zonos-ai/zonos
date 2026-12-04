import { auth } from "@clerk/nextjs/server";
import { Card, CardContent } from "@zonos/ui/components/card";
import { ZonosIcon } from "@zonos/ui/components/zonos-icon";

export default async function DashboardPage() {
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();

  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-16 max-w-screen-xl items-center gap-2.5 px-5 sm:px-8">
          <ZonosIcon className="h-6 w-3 text-brand" />
          <span className="text-xl font-semibold tracking-tight">Zonos</span>
          <a className="ml-auto text-sm text-muted-foreground hover:text-foreground" href="/home">
            Home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl px-5 py-10 sm:px-8 sm:py-16">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
          Dashboard
        </h1>

        <Card aria-labelledby="agents-heading">
          <CardContent className="gap-2 sm:p-8">
            <h2 id="agents-heading" className="text-lg font-medium">
              Agents
            </h2>
            <p className="text-sm text-muted-foreground">No agents to display.</p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
