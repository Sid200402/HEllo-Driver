import { 
  LayoutDashboard, Users, Car, MapPin, FileText, Bell, CreditCard,
  Settings, HelpCircle, Shield, TrendingUp, Wallet, Headphones,
  FileCheck, Clock, Database, Globe, Package, MessagesSquare,
  Image, Info, DollarSign, UserCog, Calendar, Zap, Ticket, UserPlus, Activity
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { useSystemSettings } from "@/hooks/useSystemSettings";

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, group: "Main" },
  { title: "Live Dashboard", url: "/dashboard/live", icon: Activity, group: "Main" },
  { title: "Users", url: "/dashboard/users", icon: Users, group: "Management" },
  { title: "Drivers", url: "/dashboard/drivers", icon: Car, group: "Management" },
  { title: "Driver Applications", url: "/dashboard/driver-applications", icon: UserPlus, group: "Management" },
  { title: "Rides", url: "/dashboard/rides", icon: TrendingUp, group: "Management" },
  { title: "Ride Tracking", url: "/dashboard/tracking", icon: MapPin, group: "Management" },
  { title: "Zone Management", url: "/dashboard/zones", icon: MapPin, group: "Management" },
  { title: "Wallet", url: "/dashboard/wallet", icon: Wallet, group: "Financial" },
  { title: "Payment Gateway", url: "/dashboard/payments", icon: CreditCard, group: "Financial" },
  { title: "Surge Pricing", url: "/dashboard/surge-pricing", icon: Zap, group: "Financial" },
  { title: "Commission", url: "/dashboard/commission", icon: DollarSign, group: "Financial" },
  { title: "Tax Master", url: "/dashboard/tax", icon: FileCheck, group: "Configuration" },
  { title: "Service Types", url: "/dashboard/services", icon: Package, group: "Configuration" },
  { title: "City/State", url: "/dashboard/locations", icon: MapPin, group: "Configuration" },
  { title: "Master Data", url: "/dashboard/master-data", icon: Database, group: "Configuration" },
  { title: "Documents", url: "/dashboard/documents", icon: FileText, group: "Configuration" },
  { title: "Time Zones", url: "/dashboard/timezone", icon: Clock, group: "Configuration" },
  { title: "Notifications", url: "/dashboard/notifications", icon: Bell, group: "Communication" },
  { title: "Support", url: "/dashboard/support", icon: Headphones, group: "Communication" },
  { title: "Messages", url: "/dashboard/messages", icon: MessagesSquare, group: "Communication" },
  { title: "Banners", url: "/dashboard/banners", icon: Image, group: "Content" },
  { title: "FAQ", url: "/dashboard/faq", icon: HelpCircle, group: "Content" },
  { title: "About", url: "/dashboard/about", icon: Info, group: "Content" },
  { title: "Staff", url: "/dashboard/staff", icon: UserCog, group: "System" },
  { title: "System Setup", url: "/dashboard/system", icon: Settings, group: "System" },
];

const groupedMenuItems = menuItems.reduce((acc, item) => {
  if (!acc[item.group]) {
    acc[item.group] = [];
  }
  acc[item.group].push(item);
  return acc;
}, {} as Record<string, typeof menuItems>);

export function AppSidebar() {
  const { open } = useSidebar();
  const { settings } = useSystemSettings();

  return (
    <Sidebar collapsible="icon" className="border-r border-white/10">
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {open && (
          <div className="flex items-center gap-2">
            {settings?.logoLight ? (
              <img 
                src={settings.logoLight} 
                alt="Logo" 
                className="w-6 h-6" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <Shield className={`w-6 h-6 text-primary ${settings?.logoLight ? 'hidden' : ''}`} />
            <span className="font-bold metallic-text">
              {settings?.siteTitle || "Admin Panel"}
            </span>
          </div>
        )}
        <SidebarTrigger />
      </div>

      <SidebarContent className="glass-card">
        {Object.entries(groupedMenuItems).map(([group, items]) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel className="text-muted-foreground">{group}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className="hover:bg-primary/10 transition-colors"
                        activeClassName="bg-primary/20 text-primary font-medium border-l-2 border-primary"
                      >
                        <item.icon className="w-4 h-4" />
                        {open && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
