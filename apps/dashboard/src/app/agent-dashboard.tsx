import {
  IconActivityHeartbeat,
  IconChevronRight,
  IconCpu2,
  IconMail,
  IconNfc,
  IconServer2,
  IconTarget,
  IconWallet,
  type TablerIcon,
} from "@tabler/icons-react";
import { Avatar, AvatarFallback } from "@zonos/ui/components/avatar";
import { Badge } from "@zonos/ui/components/badge";
import { GitHubDark, ResendDark, Slack } from "@zonos/ui/components/brand-icons";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@zonos/ui/components/card";
import { Progress } from "@zonos/ui/components/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@zonos/ui/components/tabs";
import { ZonosIcon } from "@zonos/ui/components/zonos-icon";
import { cn } from "@zonos/ui/lib/utils";
import type { ReactNode } from "react";
import { ProactivityControl } from "./proactivity-control";

const agent = {
  name: "Customer Champion",
  slug: "customer-champion",
  wallet: { balance: 24.8, limit: 25 },
  purchaseLimit: "$10.00",
  sandbox: { provider: "Vercel", region: "iad-1", used: 120, limit: 180 },
  signalsToday: 142,
};

const objectives = [
  "Unblock customer onboarding",
  "Turn recurring requests into improvements",
];

const connectedAccounts = [
  { name: "GitHub", detail: "zonos · Organization", icon: GitHubDark },
  { name: "Slack", detail: "Zonos · Workspace", icon: Slack },
  { name: "Resend", detail: "Production", icon: ResendDark },
];

const recentActivity = [
  {
    title: "Connected the Resend account",
    detail: "Today at 10:42 AM",
    icon: IconMail,
  },
  {
    title: "Funded the cloud sandbox",
    detail: "Today at 9:55 AM",
    icon: IconWallet,
  },
  {
    title: "Received a signal from Slack",
    detail: "Today at 9:21 AM",
    icon: IconActivityHeartbeat,
  },
];

function SummaryCard({
  id,
  title,
  icon: Icon,
  children,
  className,
}: {
  id: string;
  title: string;
  icon: TablerIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      aria-labelledby={id}
      className={cn("dashboard-surface dashboard-stat", className)}
    >
      <CardHeader className="flex-row items-center gap-2">
        <Icon className="size-4 shrink-0 text-brand" aria-hidden="true" />
        <h2 id={id} className="text-sm font-medium text-muted-foreground">
          {title}
        </h2>
      </CardHeader>
      <CardContent className="gap-2 px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
        {children}
      </CardContent>
    </Card>
  );
}

function WalletCard() {
  return (
    <section
      aria-labelledby="virtual-card-heading"
      className="grid w-full max-w-96 gap-3 lg:pt-2"
    >
      <h2
        id="virtual-card-heading"
        className="text-base font-semibold tracking-tight"
      >
        Virtual credit card
      </h2>
      <figure
        aria-label="Demo credit card ending in 4028"
        className="dashboard-payment-card relative flex aspect-[1.586] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-card-foreground sm:p-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-20 size-56 rounded-full border border-primary/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -bottom-24 size-56 rounded-full border border-primary/10"
        />
        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-2">
            <ZonosIcon className="h-5 w-2.5 text-brand" />
            <span className="font-semibold tracking-tight">Zonos</span>
          </div>
          <IconNfc
            className="size-5 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
        <IconCpu2
          className="relative size-6 text-foreground/75 sm:size-7"
          aria-hidden="true"
        />
        <div className="relative grid gap-1.5">
          <span
            className="font-mono text-sm tracking-[0.15em] sm:text-base"
            aria-hidden="true"
          >
            •••• •••• •••• 4028
          </span>
          <div className="flex justify-between gap-2 text-xs text-secondary-foreground">
            <span>{agent.name}</span>
            <span className="font-mono">12/29</span>
          </div>
        </div>
      </figure>
      <dl className="flex items-baseline justify-between gap-3 text-sm">
        <dt className="text-muted-foreground">Per-purchase limit</dt>
        <dd className="font-medium tabular-nums">{agent.purchaseLimit}</dd>
      </dl>
    </section>
  );
}

function ConnectedAccounts() {
  return (
    <Card aria-labelledby="accounts-heading" className="dashboard-surface">
      <CardHeader className="flex-row items-center gap-2">
        <CardTitle id="accounts-heading">Connected accounts</CardTitle>
        <Badge variant="outline">{connectedAccounts.length}</Badge>
      </CardHeader>
      <CardContent className="px-5 pt-3 pb-4 sm:px-6 sm:pb-5">
        <ul className="divide-y divide-border lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {connectedAccounts.map(({ name, detail, icon: Icon }) => (
            <li
              key={name}
              className="flex min-w-0 items-center gap-3 py-2.5 lg:px-4 lg:first:pl-0 lg:last:pr-0"
            >
              <Avatar aria-hidden="true">
                <AvatarFallback>
                  <Icon className="size-[18px]" />
                </AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 flex-1 gap-0.5">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-xs text-muted-foreground">{detail}</span>
              </div>
              <Badge variant="secondary">Connected</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function AgentOverview() {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        <SummaryCard
          id="wallet-heading"
          title="Wallet"
          icon={IconWallet}
          className="col-span-2 sm:col-span-1"
        >
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            ${agent.wallet.balance.toFixed(2)}
          </p>
          <Progress
            aria-label="Available wallet balance"
            value={agent.wallet.balance}
            max={agent.wallet.limit}
          />
        </SummaryCard>
        <SummaryCard id="sandbox-heading" title="Sandbox" icon={IconServer2}>
          <p className="flex flex-wrap items-baseline gap-x-1.5 text-2xl font-semibold tracking-tight tabular-nums">
            {agent.sandbox.used}
            <span className="text-xs font-normal tracking-normal text-muted-foreground">
              / {agent.sandbox.limit} min
            </span>
          </p>
          <Progress
            aria-label="Sandbox minutes used"
            value={agent.sandbox.used}
            max={agent.sandbox.limit}
          />
        </SummaryCard>
        <SummaryCard
          id="signals-heading"
          title="Signals"
          icon={IconActivityHeartbeat}
        >
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {agent.signalsToday}
          </p>
          <p className="text-xs text-muted-foreground">Received today</p>
        </SummaryCard>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="grid min-w-0 gap-4">
          <Card
            aria-labelledby="objectives-heading"
            className="dashboard-surface"
          >
            <CardHeader>
              <CardTitle id="objectives-heading">Objectives</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
              <ul className="divide-y divide-border">
                {objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2.5 py-2.5 text-sm"
                  >
                    <IconTarget
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card
            aria-labelledby="proactivity-heading"
            className="dashboard-surface"
          >
            <CardHeader>
              <CardTitle id="proactivity-heading">Proactivity</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
              <ProactivityControl />
            </CardContent>
          </Card>
        </div>
        <WalletCard />
      </div>
      <ConnectedAccounts />
    </div>
  );
}

export function AgentDashboard() {
  return (
    <>
      <header className="dashboard-chrome border-b">
        <div className="mx-auto flex min-h-15 max-w-6xl items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <ZonosIcon className="h-6 w-3 text-brand" />
          <span className="text-lg font-semibold tracking-tight">Zonos</span>
          <IconChevronRight
            className="size-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="text-sm text-muted-foreground">Cloud</span>
          <a
            className="ml-auto text-sm text-muted-foreground hover:text-foreground"
            href="/home"
          >
            Home
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 pt-7 pb-14 sm:px-6 sm:pt-10 lg:px-8">
        <div className="flex items-start gap-3 sm:gap-4">
          <Avatar
            size="lg"
            className="dashboard-avatar mt-0.5"
            aria-hidden="true"
          >
            <AvatarFallback>
              <ZonosIcon className="h-5 w-2.5 text-brand" />
            </AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 gap-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {agent.name}
              </h1>
              <Badge>Running</Badge>
            </div>
            <code className="w-fit text-xs text-muted-foreground">
              {agent.slug}
            </code>
          </div>
        </div>

        <Tabs defaultValue="overview" className="gap-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border">
            <TabsList
              variant="line"
              aria-label="Agent workspace"
              className="max-w-full"
            >
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="configuration">Configuration</TabsTrigger>
            </TabsList>
            <Badge variant="outline" className="mb-2 sm:mb-0">
              1 active session
            </Badge>
          </div>
          <TabsContent
            value="overview"
            forceMount
            className="data-[state=inactive]:hidden"
          >
            <AgentOverview />
          </TabsContent>
          <TabsContent value="activity">
            <Card
              aria-labelledby="activity-heading"
              className="dashboard-surface"
            >
              <CardHeader>
                <CardTitle id="activity-heading">Recent activity</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
                <ul className="divide-y divide-border">
                  {recentActivity.map(({ title, detail, icon: Icon }) => (
                    <li key={title} className="flex items-center gap-3 py-3">
                      <Icon
                        className="size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <div className="grid gap-0.5">
                        <span className="text-sm">{title}</span>
                        <span className="text-xs text-muted-foreground">
                          {detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="configuration">
            <Card
              aria-labelledby="configuration-heading"
              className="dashboard-surface"
            >
              <CardHeader>
                <CardTitle id="configuration-heading">Configuration</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
                <dl className="divide-y divide-border text-sm">
                  <div className="flex justify-between gap-3 py-3">
                    <dt className="text-muted-foreground">Agent ID</dt>
                    <dd className="text-right font-mono">{agent.slug}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-3">
                    <dt className="text-muted-foreground">Sandbox provider</dt>
                    <dd>{agent.sandbox.provider}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-3">
                    <dt className="text-muted-foreground">Region</dt>
                    <dd className="font-mono">{agent.sandbox.region}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-3">
                    <dt className="text-muted-foreground">
                      Per-purchase limit
                    </dt>
                    <dd className="tabular-nums">{agent.purchaseLimit}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
