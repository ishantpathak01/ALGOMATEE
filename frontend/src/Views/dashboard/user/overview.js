import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LineChart } from "@mui/x-charts/LineChart";
import { PieChart } from "@mui/x-charts/PieChart";
import {
  Coins,
  CheckCircle2,
  MessageCircleQuestion,
  School,
  Code2,
  Trophy,
  Route as RouteIcon,
  ArrowUpRight,
  Clock,
  Flame,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { getSubmissions } from "../../../APIs/user";
import { PageHeader, StatCard, Panel, EmptyState, StatusBadge, chartPalette } from "../../../components/dashboard/shell/ui";

const toKey = (d) => {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return String(d);
  return date.toISOString().slice(0, 10);
};

const lastNDays = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (n - 1 - i));
    return d;
  });

const QUICK_ACTIONS = [
  { to: "/sheet", label: "Practice sheet", hint: "Curated DSA problems", icon: Code2 },
  { to: "/contests", label: "Weekly contests", hint: "Compete and earn coins", icon: Trophy },
  { to: "/dashboard/user/blueprints", label: "Mastery paths", hint: "Your study blueprints", icon: RouteIcon },
  { to: "/mentorSearch", label: "Find a mentor", hint: "Book a doubt session", icon: MessageCircleQuestion },
];

function UserOverview() {
  const { user } = useAppContext();
  const [submissions, setSubmissions] = useState(null);

  useEffect(() => {
    if (!user?._id) return;
    let active = true;
    getSubmissions({ Id: user._id }).then((res) => {
      if (active && res?.status == 200) setSubmissions(res.data);
    });
    return () => {
      active = false;
    };
  }, [user?._id]);

  const days = useMemo(() => lastNDays(30), []);

  const activity = useMemo(() => {
    const map = {};
    Object.entries(submissions?.Submissions || {}).forEach(([date, count]) => {
      map[toKey(date)] = (map[toKey(date)] || 0) + Number(count || 0);
    });
    return days.map((d) => map[toKey(d)] || 0);
  }, [submissions, days]);

  const totalActivity = activity.reduce((a, b) => a + b, 0);

  const streak = useMemo(() => {
    let s = 0;
    for (let i = activity.length - 1; i >= 0; i--) {
      if (activity[i] > 0) s++;
      else if (i !== activity.length - 1) break;
    }
    return s;
  }, [activity]);

  const doubts = user?.Doubts || [];
  const doubtBreakdown = useMemo(() => {
    const counts = {};
    doubts.forEach((d) => {
      const key = d?.Status || "Pending";
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).map(([label, value], i) => ({
      id: i,
      label,
      value,
      color: chartPalette[i % chartPalette.length],
    }));
  }, [doubts]);

  const solved = submissions?.SolvedQuestions?.length || 0;
  const recent = submissions?.RecentSubmissions || [];
  const classrooms = user?.Classrooms?.length || 0;

  const profileChecks = [
    { label: "Profile photo", done: Boolean(user?.Picture) },
    { label: "Bio", done: Boolean(user?.Bio) },
    { label: "LeetCode", done: Boolean(user?.ProfileLinks?.LeetCode) },
    { label: "GitHub", done: Boolean(user?.ProfileLinks?.GitHub) },
    { label: "LinkedIn", done: Boolean(user?.ProfileLinks?.LinkedIn) },
  ];
  const completion = Math.round((profileChecks.filter((c) => c.done).length / profileChecks.length) * 100);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Overview"
        title={`Welcome back, ${user?.Name?.split(" ")[0] || "Coder"}`}
        description="Track your practice momentum, mentorship sessions and classroom progress in one place."
        actions={
          <>
            <Link to="/dashboard/user/profile" className="am-btn-ghost">
              View profile
            </Link>
            <Link to="/sheet" className="am-btn-primary">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Start practicing
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} label="Coins balance" value={user?.Coins ?? 0} hint="Earned from contests and streaks" icon={Coins} tone="amber" />
        <StatCard index={1} label="Problems solved" value={solved} hint={`${totalActivity} submissions in the last 30 days`} icon={CheckCircle2} tone="signal" />
        <StatCard index={2} label="Doubts raised" value={doubts.length} hint="Across all mentors" icon={MessageCircleQuestion} tone="brand" />
        <StatCard index={3} label="Classrooms" value={classrooms} hint="Joined cohorts" icon={School} tone="neutral" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Practice activity"
          description="Daily submissions over the last 30 days"
          action={
            <span className="am-badge border-amber-400/30 bg-amber-400/10 text-amber-300">
              <Flame className="h-3 w-3" aria-hidden="true" />
              {streak} day streak
            </span>
          }
          bodyClassName="px-2 pb-2 pt-0"
        >
          <div className="am-chart h-72 w-full">
            <LineChart
              xAxis={[
                {
                  scaleType: "point",
                  data: days.map((d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" })),
                  tickInterval: (_, i) => i % 5 === 0,
                },
              ]}
              series={[
                {
                  data: activity,
                  area: true,
                  showMark: false,
                  color: chartPalette[0],
                  label: "Submissions",
                  curve: "monotoneX",
                },
              ]}
              grid={{ horizontal: true }}
              slotProps={{ legend: { hidden: true } }}
              margin={{ left: 36, right: 16, top: 24, bottom: 28 }}
              sx={{ "& .MuiAreaElement-root": { fill: "url(#am-area)", opacity: 1 } }}
            >
              <defs>
                <linearGradient id="am-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4F7BFF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#4F7BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            </LineChart>
          </div>
        </Panel>

        <Panel title="Doubt sessions" description="Status of your requests">
          {doubtBreakdown.length ? (
            <div className="flex flex-col gap-4">
              <div className="am-chart h-44">
                <PieChart
                  series={[{ data: doubtBreakdown, innerRadius: 52, outerRadius: 76, paddingAngle: 3, cornerRadius: 4 }]}
                  slotProps={{ legend: { hidden: true } }}
                  margin={{ left: 0, right: 0, top: 0, bottom: 0 }}
                />
              </div>
              <ul className="flex flex-col gap-2">
                {doubtBreakdown.map((d) => (
                  <li key={d.label} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-300">
                      <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                      {d.label}
                    </span>
                    <span className="font-display font-semibold text-gray-100">{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <EmptyState
              icon={MessageCircleQuestion}
              title="No doubts yet"
              description="Book a 1:1 session with a mentor whenever you get stuck."
              action={
                <Link to="/mentorSearch" className="am-btn-ghost mt-1 text-xs">
                  Browse mentors
                </Link>
              }
            />
          )}
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2" title="Recent submissions" description="Your latest attempts" bodyClassName="p-0">
          {recent.length ? (
            <div className="overflow-x-auto am-scroll">
              <table className="am-table">
                <thead>
                  <tr>
                    <th scope="col">Problem</th>
                    <th scope="col">Language</th>
                    <th scope="col" className="text-right">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.slice(0, 6).map((s, i) => (
                    <tr key={`${s.QuestionId}-${i}`}>
                      <td className="font-medium text-gray-100">{s.Title}</td>
                      <td>
                        <span className="am-badge border-line bg-ink-600 font-mono text-gray-300">{s.Language}</span>
                      </td>
                      <td className="text-right text-gray-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {s.Timestamp ? new Date(s.Timestamp).toLocaleDateString() : "--"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState icon={Code2} title="No submissions yet" description="Solve your first problem to see it here." />
          )}
        </Panel>

        <Panel title="Profile strength" description="Complete your profile to stand out to mentors">
          <div className="flex flex-col gap-4">
            <div className="flex items-end justify-between">
              <span className="font-display text-4xl font-semibold text-gray-50">{completion}%</span>
              <Link to="/dashboard/user/profile" className="text-xs font-medium text-brand-300 hover:text-brand-50">
                Edit profile
              </Link>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-ink-600" role="progressbar" aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100} aria-label="Profile completion">
              <div className="h-full rounded-full bg-brand-500 transition-all duration-700" style={{ width: `${completion}%` }} />
            </div>
            <ul className="flex flex-col gap-2">
              {profileChecks.map((c) => (
                <li key={c.label} className="flex items-center justify-between text-sm">
                  <span className={c.done ? "text-gray-200" : "text-gray-500"}>{c.label}</span>
                  <StatusBadge status={c.done ? "Completed" : "Missing"} />
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {QUICK_ACTIONS.map(({ to, label, hint, icon: Icon }) => (
          <Link key={to} to={to} className="am-card am-card-hover group flex items-center gap-4 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-medium text-gray-100">{label}</span>
              <span className="truncate text-xs text-gray-500">{hint}</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 text-gray-600 transition-colors group-hover:text-brand-300" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default UserOverview;
