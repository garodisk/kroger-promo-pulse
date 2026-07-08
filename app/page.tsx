"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BadgeCheck,
  BellDot,
  ChartNoAxesCombined,
  ChevronDown,
  CircleDollarSign,
  Filter,
  Gauge,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Sparkles,
  Store,
  TrendingDown,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  mentions,
  problemThemes,
  recommendations,
  references,
  researchNotes,
  sentimentOverview,
  sentimentOverTime,
  sourceBreakdown,
  themes,
  type Sentiment,
  type Source,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const sentimentVariant: Record<Sentiment, "positive" | "neutral" | "negative"> = {
  Positive: "positive",
  Neutral: "neutral",
  Negative: "negative",
};

const sentimentText: Record<Sentiment, string> = {
  Positive: "text-emerald-700",
  Neutral: "text-sky-700",
  Negative: "text-rose-700",
};

const sourceColors: Record<Source, string> = {
  "YouTube Search": "bg-red-50 text-red-700 border-red-100",
  Reddit: "bg-orange-50 text-orange-700 border-orange-100",
  Forum: "bg-orange-50 text-orange-700 border-orange-100",
  News: "bg-indigo-50 text-indigo-700 border-indigo-100",
  "Social/X": "bg-cyan-50 text-cyan-700 border-cyan-100",
  "Coupon Blog": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Shopping Web": "bg-slate-50 text-slate-700 border-slate-200",
  "Hacker News": "bg-amber-50 text-amber-700 border-amber-100",
};

const allSources = ["All sources", ...Array.from(new Set(mentions.map((mention) => mention.source)))];
const allSentiments = ["All sentiment", "Positive", "Neutral", "Negative"] as const;
const allThemes = ["All themes", ...themes.map((theme) => theme.name)];

const totalEvidence = themes.reduce((sum, theme) => sum + theme.evidenceCount, 0);
const negativeThemes = themes.filter((theme) => theme.sentiment === "Negative").length;
const positiveSignals = themes
  .filter((theme) => theme.sentiment === "Positive")
  .reduce((sum, theme) => sum + theme.signalScore, 0);

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function SelectControl({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative flex min-w-[160px] items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
      <span className="sr-only">{label}</span>
      <Filter className="h-4 w-4 text-slate-400" aria-hidden="true" />
      <select
        className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-slate-700 outline-none"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400" aria-hidden="true" />
    </label>
  );
}

function SourceBadge({ source }: { source: Source }) {
  return <span className={cn("rounded-full border px-2 py-1 text-xs font-medium", sourceColors[source])}>{source}</span>;
}

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("tldr");
  const [sourceFilter, setSourceFilter] = useState<string>("All sources");
  const [sentimentFilter, setSentimentFilter] = useState<string>("All sentiment");
  const [themeFilter, setThemeFilter] = useState<string>("All themes");
  const [search, setSearch] = useState("");

  const filteredMentions = useMemo(() => {
    return mentions.filter((mention) => {
      const matchesSource = sourceFilter === "All sources" || mention.source === sourceFilter;
      const matchesSentiment = sentimentFilter === "All sentiment" || mention.sentiment === sentimentFilter;
      const matchesTheme = themeFilter === "All themes" || mention.theme === themeFilter;
      const matchesSearch =
        search.trim().length === 0 ||
        mention.snippet.toLowerCase().includes(search.toLowerCase()) ||
        mention.theme.toLowerCase().includes(search.toLowerCase());

      return matchesSource && matchesSentiment && matchesTheme && matchesSearch;
    });
  }, [search, sentimentFilter, sourceFilter, themeFilter]);

  const navItems = [
    { label: "TL;DR", id: "tldr", icon: Sparkles },
    { label: "Overview", id: "overview", icon: LayoutDashboard },
    { label: "Themes", id: "themes", icon: ChartNoAxesCombined },
    { label: "Evidence", id: "evidence", icon: MessageSquareText },
    { label: "Signals", id: "signals", icon: BellDot },
  ];

  function navigateToSection(sectionId: string) {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="min-h-screen text-slate-950">
      <div className="flex">
        <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white/85 px-5 py-6 backdrop-blur xl:block">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-sky-200 bg-sky-50 text-sky-700">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">Kroger Promo Pulse</p>
              <p className="text-xs text-slate-500">Built by Codex</p>
            </div>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => navigateToSection(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                  activeSection === item.id
                    ? "border border-sky-200 bg-sky-50 text-sky-900 shadow-sm"
                    : "text-slate-600 hover:bg-sky-50 hover:text-sky-900",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-lg border border-rose-100 bg-rose-50 p-4">
            <p className="text-sm font-semibold text-rose-950">Research snapshot</p>
            <p className="mt-2 text-sm leading-5 text-rose-800">
              Public-web evidence only. No internal Kroger data, private data, live scraping, or API feeds are connected.
            </p>
          </div>

          <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <Gauge className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold">Connector ready</p>
                <p className="text-xs text-slate-500">Schema prepared for future feeds</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="w-full xl:pl-72">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
            <div className="flex flex-col gap-4 px-4 py-4 md:px-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="bg-white">
                    Public-web research dashboard
                  </Badge>
                  <Badge variant="outline" className="bg-white">
                    Built by Codex
                  </Badge>
                </div>
                <h1 className="mt-3 max-w-4xl text-2xl font-semibold tracking-normal text-slate-950 md:text-3xl">
                  Kroger pricing and promotions pulse
                </h1>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
                  Public-web and Reddit/forum-informed analysis of what shoppers say about Kroger pricing, coupons,
                  fuel rewards, shelf labels, and promotion trust.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <Sparkles className="h-5 w-5 text-rose-600" />
                <div>
                  <p className="text-xs font-medium uppercase text-slate-400">Built by</p>
                  <p className="text-sm font-semibold text-slate-800">Codex</p>
                </div>
              </div>
            </div>
          </header>

          <div className="space-y-6 px-4 py-6 md:px-8">
            <section id="tldr" className="scroll-mt-24">
              <Card className="overflow-hidden border-sky-200 bg-gradient-to-br from-sky-50 via-white to-cyan-50 text-slate-950">
                <CardContent className="p-6 md:p-7">
                  <div className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="border-sky-200 bg-white text-sky-800">
                          Executive TL;DR
                        </Badge>
                        <Badge variant="negative">4 risk-led themes</Badge>
                      </div>
                      <h2 className="mt-4 text-2xl font-semibold tracking-normal md:text-3xl">
                        Shoppers are not only asking for lower prices. They are asking Kroger to make deals feel fair,
                        automatic, and trustworthy.
                      </h2>
                      <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
                        The pricing and promotion team should prioritize price integrity, auto-applied advertised
                        offers, simpler promo mechanics, clear fuel-point redemption, and proactive make-goods when
                        promoted items are unavailable.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        ["Primary risk", "Price at shelf, app, and register does not always feel consistent."],
                        ["Biggest fix", "Auto-apply high-reach advertised coupons for loyalty-card shoppers."],
                        ["Trust lever", "Publish guardrails for digital shelf labels and pricing changes."],
                        ["Positive wedge", "Private label, paper coupons, fuel points, and clear weekly deals still work."],
                      ].map(([title, text]) => (
                        <div key={title} className="rounded-lg border border-sky-200 bg-white/85 p-4 shadow-sm">
                          <p className="text-xs font-semibold uppercase text-sky-700">{title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-800">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section id="overview" className="grid scroll-mt-24 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Evidence items",
                  value: formatNumber(totalEvidence),
                  note: "Curated across 12 themes",
                  icon: MessageSquareText,
                  tone: "text-slate-700",
                },
                {
                  label: "Problem themes",
                  value: problemThemes.length.toString(),
                  note: `${negativeThemes} themes currently risk-led`,
                  icon: TrendingDown,
                  tone: "text-rose-700",
                },
                {
                  label: "Positive drivers",
                  value: formatNumber(positiveSignals),
                  note: "Signal score from positive themes",
                  icon: BadgeCheck,
                  tone: "text-emerald-700",
                },
                {
                  label: "Top source",
                  value: "News",
                  note: "Most cited evidence source",
                  icon: CircleDollarSign,
                  tone: "text-orange-700",
                },
              ].map((metric) => (
                <Card key={metric.label} className="overflow-hidden">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                        <p className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">{metric.value}</p>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100">
                        <metric.icon className={cn("h-5 w-5", metric.tone)} />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-500">{metric.note}</p>
                  </CardContent>
                </Card>
              ))}
            </section>

            <section id="signals" className="grid scroll-mt-24 gap-6 xl:grid-cols-[1.45fr_0.9fr]">
              <Card>
                <CardHeader className="flex-row items-start justify-between gap-4">
                  <div>
                    <CardTitle>Sentiment Over Time</CardTitle>
                    <CardDescription>
                      Directional sentiment share from curated public evidence, not total internet volume.
                    </CardDescription>
                  </div>
                  <Badge variant="outline">Directional</Badge>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={sentimentOverTime} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="negative" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#e11d48" stopOpacity={0.24} />
                            <stop offset="95%" stopColor="#e11d48" stopOpacity={0.02} />
                          </linearGradient>
                          <linearGradient id="positive" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="period" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                        <YAxis
                          domain={[0, 100]}
                          tickFormatter={(value) => `${value}%`}
                          tickLine={false}
                          axisLine={false}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 8,
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 16px 40px rgba(15, 23, 42, 0.12)",
                          }}
                        />
                        <Area type="monotone" dataKey="negative" stroke="#e11d48" fill="url(#negative)" strokeWidth={2} />
                        <Area type="monotone" dataKey="neutral" stroke="#0ea5e9" fill="#e0f2fe" strokeWidth={2} />
                        <Area type="monotone" dataKey="positive" stroke="#10b981" fill="url(#positive)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Overall Sentiment</CardTitle>
                    <CardDescription>Share of curated evidence items</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid items-center gap-4 sm:grid-cols-[170px_1fr]">
                      <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={sentimentOverview} dataKey="value" nameKey="name" innerRadius={52} outerRadius={76} paddingAngle={4}>
                              {sentimentOverview.map((entry) => (
                                <Cell key={entry.name} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-3">
                        {sentimentOverview.map((item) => (
                          <div key={item.name} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.fill }} />
                              <span className="font-medium text-slate-700">{item.name}</span>
                            </div>
                            <span className="font-semibold text-slate-950">{item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Sources</CardTitle>
                    <CardDescription>Curated evidence items by channel</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sourceBreakdown} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                          <CartesianGrid vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="source" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                          <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                          <Tooltip cursor={{ fill: "#f8fafc" }} />
                          <Bar dataKey="mentions" radius={[6, 6, 0, 0]} fill="#2563eb" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[0.95fr_1.4fr]">
              <Card className="border-sky-200 bg-gradient-to-br from-sky-50 to-white text-slate-950">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-sky-600" />
                    <CardTitle>AI Executive Summary</CardTitle>
                  </div>
                  <CardDescription>
                    Generated from the public-web research snapshot. Evidence is paraphrased and source-linked.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {[
                    {
                      title: "What people care about most",
                      text: "Trustworthy shelf-to-checkout prices, easy coupon redemption, and proof that Kroger value beats Walmart, Aldi, Costco, or local alternatives.",
                    },
                    {
                      title: "Biggest pain points",
                      text: "Expired tags, digital coupons not applying, app-only access, fuel redemption confusion, and fear that digital shelf labels enable surge pricing.",
                    },
                    {
                      title: "Positive drivers",
                      text: "Fuel points, paper coupons, private-label value, weekly ad planning, and automatic multi-buy savings when mechanics are clear.",
                    },
                    {
                      title: "Leadership mandate",
                      text: "Make every advertised deal feel automatic, auditable, and fair. The pricing team should optimize for trust, not only promotional depth.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-lg border border-sky-200 bg-white/85 p-4 shadow-sm">
                      <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6">
                <Card>
                  <CardHeader className="flex-row items-start justify-between gap-4">
                    <div>
                      <CardTitle>Top Pricing And Promotion Themes</CardTitle>
                      <CardDescription>Ranked by public evidence strength and strategic relevance</CardDescription>
                    </div>
                    <Badge variant="outline">{themes.length} themes</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 lg:grid-cols-2">
                      {themes.slice(0, 6).map((theme) => (
                        <div key={theme.id} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-slate-950">{theme.name}</p>
                              <p className="mt-1 text-xs text-slate-500">
                                {theme.evidenceCount} evidence items | {theme.signalScore} signal
                              </p>
                            </div>
                            <Badge variant={sentimentVariant[theme.sentiment]}>{theme.sentiment}</Badge>
                          </div>
                          <p className="mt-3 text-sm leading-5 text-slate-600">{theme.summary}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {theme.sources.map((source) => (
                              <SourceBadge key={source} source={source} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Research Method</CardTitle>
                    <CardDescription>How this static snapshot should be interpreted</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {researchNotes.map((note) => (
                        <div key={note} className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-600" />
                          <p className="text-sm leading-6 text-slate-700">{note}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section id="themes" className="scroll-mt-24">
              <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h2 className="text-xl font-semibold tracking-normal text-slate-950">Major Customer Problem Themes</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    The six issues pricing and promotions leadership should treat as the core customer happiness backlog.
                  </p>
                </div>
                <Badge variant="negative">Priority signals</Badge>
              </div>
              <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                {problemThemes.map((problem) => (
                  <Card key={problem.title} className="overflow-hidden">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-950">{problem.title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{problem.customerPain}</p>
                        </div>
                        <Badge
                          variant={
                            problem.severity === "Critical"
                              ? "negative"
                              : problem.severity === "High"
                                ? "neutral"
                                : "outline"
                          }
                        >
                          {problem.severity}
                        </Badge>
                      </div>
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <p className="text-xs font-semibold uppercase text-slate-400">Leadership readout</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{problem.leadershipReadout}</p>
                      </div>
                      <div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3">
                        <p className="text-xs font-semibold uppercase text-emerald-700">Recommended fix</p>
                        <p className="mt-2 text-sm leading-6 text-emerald-900">{problem.fix}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h2 className="text-xl font-semibold tracking-normal text-slate-950">Leadership Recommendations</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Practical actions for pricing, loyalty, merchandising, store operations, and digital product teams.
                  </p>
                </div>
                <Badge variant="positive">Customer happiness plan</Badge>
              </div>
              <div className="grid gap-4 xl:grid-cols-2">
                {recommendations.map((recommendation) => (
                  <Card key={recommendation.title}>
                    <CardContent className="p-5">
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              variant={
                                recommendation.priority === "P0"
                                  ? "negative"
                                  : recommendation.priority === "P1"
                                    ? "neutral"
                                    : "outline"
                              }
                            >
                              {recommendation.priority}
                            </Badge>
                            <Badge variant="source">{recommendation.owner}</Badge>
                          </div>
                          <h3 className="mt-3 text-base font-semibold text-slate-950">{recommendation.title}</h3>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-700">{recommendation.action}</p>
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <p className="text-xs font-semibold uppercase text-slate-400">Success metric</p>
                        <p className="mt-2 text-sm font-medium leading-6 text-slate-800">{recommendation.successMetric}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h2 className="text-xl font-semibold tracking-normal text-slate-950">Theme Detail Cards</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Each theme includes an AI-style readout, business relevance, and example public-style snippets.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                {themes.map((theme) => (
                  <Card key={theme.id} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <CardTitle>{theme.name}</CardTitle>
                          <CardDescription>
                            {theme.evidenceCount} evidence items | {theme.signalScore} signal score
                          </CardDescription>
                        </div>
                        <Badge variant={sentimentVariant[theme.sentiment]}>{theme.sentiment}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-400">AI summary</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{theme.summary}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-400">Why it matters</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{theme.whyItMatters}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {theme.sources.map((source) => (
                          <SourceBadge key={source} source={source} />
                        ))}
                      </div>
                      <div className="mt-auto space-y-2">
                        {theme.snippets.map((snippet, index) => (
                          <div key={`${theme.id}-${index}`} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                            <div className="mb-2 flex items-center justify-between gap-2">
                              <SourceBadge source={snippet.source} />
                              <span className={cn("text-xs font-semibold", sentimentText[snippet.sentiment])}>
                                {snippet.sentiment}
                              </span>
                            </div>
                            <a
                              href={snippet.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-medium text-slate-500 underline-offset-4 hover:text-rose-700 hover:underline"
                            >
                              {snippet.sourceName}
                            </a>
                            <p className="mt-2 text-sm leading-5 text-slate-700">{snippet.snippet}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="evidence" className="scroll-mt-24">
              <Card>
                <CardHeader className="gap-4">
                  <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                      <CardTitle>Evidence Explorer</CardTitle>
                      <CardDescription>Filter paraphrased public evidence by source, sentiment, theme, or keyword.</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2 md:flex-row md:flex-wrap">
                      <SelectControl label="Source" value={sourceFilter} options={allSources} onChange={setSourceFilter} />
                      <SelectControl
                        label="Sentiment"
                        value={sentimentFilter}
                        options={allSentiments}
                        onChange={setSentimentFilter}
                      />
                      <SelectControl label="Theme" value={themeFilter} options={allThemes} onChange={setThemeFilter} />
                    </div>
                  </div>
                  <div className="relative max-w-xl">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search evidence or themes"
                      className="h-10 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-700 outline-none ring-rose-600 transition focus:ring-2"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-hidden rounded-lg border border-slate-200">
                    <div className="hidden grid-cols-[110px_130px_120px_1fr_96px] gap-4 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase text-slate-500 md:grid">
                      <span>Date</span>
                      <span>Source</span>
                      <span>Sentiment</span>
                      <span>Theme and evidence</span>
                      <span className="text-right">Signal</span>
                    </div>
                    <div className="divide-y divide-slate-200 bg-white">
                      {filteredMentions.map((mention) => (
                        <div
                          key={mention.id}
                          className="grid gap-3 px-4 py-4 text-sm md:grid-cols-[110px_130px_120px_1fr_96px] md:items-start md:gap-4"
                        >
                          <span className="font-medium text-slate-600">{mention.date}</span>
                          <span>
                            <SourceBadge source={mention.source} />
                          </span>
                          <span>
                            <Badge variant={sentimentVariant[mention.sentiment]}>{mention.sentiment}</Badge>
                          </span>
                          <div>
                            <p className="font-semibold text-slate-950">{mention.theme}</p>
                            <p className="mt-1 leading-5 text-slate-600">{mention.snippet}</p>
                            <a
                              href={mention.url}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2 inline-flex text-xs font-medium text-slate-500 underline-offset-4 hover:text-rose-700 hover:underline"
                            >
                              {mention.sourceName}
                            </a>
                          </div>
                          <span className="font-semibold text-slate-950 md:text-right">{formatNumber(mention.reach)}</span>
                        </div>
                      ))}
                      {filteredMentions.length === 0 ? (
                        <div className="px-4 py-10 text-center text-sm text-slate-500">
                          No evidence items match the current filters.
                        </div>
                      ) : null}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <Card>
                <CardHeader>
                  <CardTitle>References</CardTitle>
                  <CardDescription>
                    Public sources used to build the themes, evidence, and leadership recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 md:grid-cols-2">
                    {references.map((reference) => (
                      <a
                        key={reference.url}
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-rose-200 hover:bg-white hover:shadow-soft"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-slate-950 group-hover:text-rose-700">
                              {reference.title}
                            </p>
                            <p className="mt-1 text-xs font-medium uppercase text-slate-400">{reference.publisher}</p>
                          </div>
                          <Badge variant="source">Open</Badge>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-600">{reference.note}</p>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
