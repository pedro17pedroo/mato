"use client"
import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  Calendar
} from "lucide-react"
import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { OrganizationSwitcher } from "@/components/organization-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Ariclene Chimbili",
    email: "achimbili@okueca.com",
    avatar: "/avatars/shadcn.jpg",
  },
  organizations: [
    {
      name: "Okueca Lisbon Ltd",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Okueca Porto Ltd",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Okueca Luanda Ltd",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Management",
      url: "#",
      icon: SquareTerminal,
      isActive: false,
      items: [
        {
          title: "Clients",
          url: "#",
        },
        {
          title: "Employers",
          url: "#",
        },
        {
          title: "Suppliers",
          url: "#",
        },
      ],
    },
    {
      title: "Stock Management",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Products",
          url: "#",
        },
        {
          title: "Moviments(In/Out)",
          url: "#",
        },
        {
          title: "Reports & Statistics",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Treasury",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Cash(Inflow/Outflow)",
          url: "#",
        },
        {
          title: "Accounts Payable",
          url: "#",
        },
        {
          title: "Accounts Receivable",
          url: "#",
        },
        {
          title: "Financial Reports",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "organization",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
  dashboard: [
    {
      name: "Traffic Panel",
      url: "#",
      icon: Map,
    },
    {
      name: "Statistics",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Activities Calendar",
      url: "#",
      icon: Calendar,
    },
    {
      name: "Leads",
      url: "#",
      icon: Calendar,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <OrganizationSwitcher organizations={data.organizations} />
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={data.dashboard} name="Dashboard" />
        <NavMain items={data.navMain} name="Administrative Management" />
        {/*<NavProjects projects={data.projects} name="Projects" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

