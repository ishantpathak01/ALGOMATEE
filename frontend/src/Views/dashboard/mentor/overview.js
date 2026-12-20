import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { BarChart } from "@mui/x-charts/BarChart";
import {
  Star,
  Users,
  MessageSquare,
  CalendarCheck,
  Inbox,
  ShieldCheck,
  ShieldAlert,
  ArrowUpRight,
  School,
  Briefcase,
  BookOpen,
  Code2,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { PageHeader, StatCard, Panel, EmptyState, StatusBadge, chartPalette } from "../../../components/dashboard/shell/ui";

const QUICK_ACTIONS = [
  { to: "/dashboard/mentor/mentorship", label: "Mentorship", hint: "Review doubt requests", icon: CalendarCheck },
  { to: "/dashboard/mentor/classroom", label: "Classrooms", hint: "Notes, assignments, students", icon: School },
  { to: "/dashboard/mentor/questions", label: "Question bank", hint: "Author practice problems", icon: Code2 },
  { to: "/dashboard/mentor/courses", label: "Courses", hint: "Manage your content", icon: BookOpen },
  { to: "/dashboard/mentor/jobs", label: "Job board", hint: "Post opportunities", icon: Briefcase },
  { to: "/dashboard/mentor/chats", label: "Chats", hint: "Talk with students", icon: MessageSquare },
];

function MentorOverview() {
  const { user } = useAppContext();

  const pending = user?.Doubts || [];
  const accepted = user?.AcceptedDoubts || [];
  const ratingCount = user?.Rating?.Count || 0;
  const avgRating = ratingCount ? (user.Rating.Score / ratingCount).toFixed(1) : "0.0";

  const distribution = useMemo(() => {
    const buckets = [0, 0, 0, 0, 0];
    accepted.forEach((d) => {
      const r = Math.round(Number(d?.Rating));
      if (r >= 1 && r <= 5) buckets[r - 1] += 1;
    });
    return buckets;
  }, [accepted]);

  const hasRatings = distribution.some((v) => v > 0);
  const expertise = Object.keys(user?.Expertise || {});
  const status = user?.VerificationStatus || (user?.Verified ? "approved" : "pending");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Mentor overview"
        title={`Good to see you, ${user?.Name?.split(" ")[0] || "Mentor"}`}
        description="Your mentorship pipeline, student reach and session quality at a glance."
        actions={
          <>
            <Link to="/dashboard/mentor/profile" className="am-btn-ghost">
              Edit profile
            </Link>
            <Link to="/dashboard/mentor/mentorship" className="am-btn-primary">
              <Inbox className="h-4 w-4" aria-hidden="true" />
              Review requests
            </Link>
          </>
        }
      />

      {!user?.Verified && (
        <div className="am-card flex items-start gap-3 border-amber-400/30 bg-amber-400/5 p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-amber-200">Your mentor profile is under review</p>
            <p className="text-sm text-gray-400">
              {user?.RejectionReason
                ? `Feedback from the admin team: ${user.RejectionReason}`
                : "Some features unlock once an admin approves your application."}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} label="Average rating" value={avgRating} hint={`${ratingCount} reviews`} icon={Star} tone="amber" />
        <StatCard index={1} label="Students reached" value={user?.Users?.length || 0} hint="Unique learners" icon={Users} tone="brand" />
        <StatCard index={2} label="Pending requests" value={pending.length} hint="Awaiting your response" icon={Inbox} tone="neutral" />
        <StatCard index={3} label="Sessions accepted" value={accepted.length} hint={`${user?.Chats?.length || 0} active chats`} icon={CalendarCheck} tone="signal" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2" title="Incoming doubt requests" description="Latest requests from students" bodyClassName="p-0"
          action={
            <Link to="/dashboard/mentor/mentorship" className="text-xs font-medium text-brand-300 hover:text-brand-50">
              View all
            </Link>
          }
        >
          {pending.length ? (
            <div className="overflow-x-auto am-scroll">
              <table className="am-table">
                <thead>
                  <tr>
                    <th scope="col">Student</th>
                    <th scope="col">Message</th>
                    <th scope="col">Slot</th>
                    <th scope="col" className="text-right">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.slice(0, 6).map((d, i) => (
                    <tr key={d.Key || i}>
                      <td className="whitespace-nowrap font-medium text-gray-100">{d.Name}</td>
                      <td className="max-w-xs truncate text-gray-400">{d.Message}</td>
                      <td className="whitespace-nowrap">
                        <span className="am-badge border-line bg-ink-600 font-mono text-gray-300">{d.Slot}</span>
                      </td>
                      <td className="whitespace-nowrap text-right text-gray-400">{d.Date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState icon={Inbox} title="Inbox zero" description="New doubt requests from students will appear here." />
          )}
        </Panel>

        <Panel title="Rating distribution" description="From completed sessions" bodyClassName="px-2 pb-2 pt-0">
          {hasRatings ? (
            <div className="am-chart h-64">
              <BarChart
                xAxis={[{ scaleType: "band", data: ["1", "2", "3", "4", "5"], label: "Stars" }]}
                series={[{ data: distribution, color: chartPalette[2], label: "Sessions" }]}
                borderRadius={6}
                grid={{ horizontal: true }}
                slotProps={{ legend: { hidden: true } }}
                margin={{ left: 32, right: 12, top: 20, bottom: 44 }}
              />
            </div>
          ) : (
            <div className="px-3 pb-3">
              <EmptyState icon={Star} title="No ratings yet" description="Students rate sessions after they finish." />
            </div>
          )}
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel title="Verification" description="Your mentor application status">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${user?.Verified ? "border-signal-400/30 bg-signal-400/10 text-signal-400" : "border-amber-400/30 bg-amber-400/10 text-amber-300"}`}>
                {user?.Verified ? <ShieldCheck className="h-5 w-5" aria-hidden="true" /> : <ShieldAlert className="h-5 w-5" aria-hidden="true" />}
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-100">{user?.Verified ? "Verified mentor" : "Not yet verified"}</span>
                <span className="text-xs text-gray-500">{user?.Experience || 0} years experience</span>
              </div>
              <span className="ml-auto">
                <StatusBadge status={status} />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="am-label">Expertise</span>
              {expertise.length ? (
                <div className="flex flex-wrap gap-2">
                  {expertise.map((e) => (
                    <span key={e} className="am-badge border-brand-500/30 bg-brand-500/10 text-brand-300">
                      {e}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-gray-500">Add your expertise from the profile page.</span>
              )}
            </div>
          </div>
        </Panel>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:col-span-2">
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
    </div>
  );
}

export default MentorOverview;
