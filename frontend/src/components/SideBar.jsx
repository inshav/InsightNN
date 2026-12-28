
import {
  LayoutDashboard,
  Upload,
  ChartNoAxesCombined,
  Users,
  BrainCircuit,
  FileText,
  Settings,
  Activity,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { name: "Data Upload", icon: Upload, id: "upload" },
  { name: "Sales Analytics", icon: ChartNoAxesCombined, id: "sales" },
  { name: "Customer Analytics", icon: Users, id: "customers" },
  { name: "AI Analysis", icon: BrainCircuit, id: "ai" },
  { name: "Reports", icon: FileText, id: "reports" },
  { name: "Settings", icon: Settings, id: "settings" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-[#670626] px-5 py-6 text-white">

      {/* Logo and Branding */}
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-[#BAD797] p-2 text-[#670626]">
          <Activity size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide">
            InsightNN
          </h1>
          <p className="text-xs text-[#BAD797]">
            Business Intelligence
          </p>
        </div>
      </div>

      {/* Navigation Heading */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#BAD797]/70">
        Workspace
      </p>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-[#BAD797] text-[#670626] shadow-md"
                  : "text-white/80 hover:bg-white/10 hover:text-[#BAD797]"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* AI Information Card */}
      <div className="rounded-xl border border-[#BAD797]/30 bg-[#4F041D] p-4">
        <div className="flex items-center gap-2">
          <BrainCircuit size={18} className="text-[#BAD797]" />
          <p className="text-sm font-semibold">
            InsightNN AI
          </p>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-white/70">
          Your business, understood better.
        </p>
      </div>

    </aside>
  );
}
