"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Package,
  MapPin,
  LogOut,
  Camera,
  Mail,
  Phone,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

type TabId =
  | "profile"
  | "notifications"
  | "security"
  | "billing"
  | "orders"
  | "addresses";

const tabs: { id: TabId; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "orders", label: "Orders", icon: Package },
  { id: "addresses", label: "Addresses", icon: MapPin },
];

function AccountPage() {
  const [active, setActive] = useState<TabId>("profile");

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background blobs */}
      <motion.div
        className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-chart-4/10 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Back to home
            </Link>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Account Settings
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your profile and preferences
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Badge className="gap-1.5 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Pro Member
            </Badge>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border bg-card p-3 shadow-sm h-fit lg:sticky lg:top-6"
          >
            <ProfileSummary />
            <nav className="mt-4 space-y-1">
              {tabs.map((tab, i) => {
                const Icon = tab.icon;
                const isActive = active === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActive(tab.id)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.04 }}
                    whileHover={{ x: 4 }}
                    className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl bg-primary"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4" />
                    <span className="relative z-10 flex-1 text-left">
                      {tab.label}
                    </span>
                    <ChevronRight
                      className={`relative z-10 h-4 w-4 transition-transform ${
                        isActive ? "translate-x-0" : "-translate-x-1 opacity-0"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </nav>
            <div className="mt-3 border-t pt-3">
              <motion.button
                whileHover={{ x: 4 }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </motion.button>
            </div>
          </motion.aside>

          {/* Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border bg-card p-6 shadow-sm md:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {active === "profile" && <ProfileTab />}
                {active === "notifications" && <NotificationsTab />}
                {active === "security" && <SecurityTab />}
                {active === "billing" && <BillingTab />}
                {active === "orders" && <OrdersTab />}
                {active === "addresses" && <AddressesTab />}
              </motion.div>
            </AnimatePresence>
          </motion.main>
        </div>
      </div>
    </div>
  );
}

function ProfileSummary() {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
      <motion.div
        whileHover={{ scale: 1.05, rotate: 5 }}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-primary to-chart-4 text-primary-foreground font-semibold"
      >
        AS
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />
      </motion.div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">Alex Stone</p>
        <p className="truncate text-xs text-muted-foreground">alex@stone.io</p>
      </div>
    </div>
  );
}

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function FieldRow({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

function ProfileTab() {
  return (
    <div>
      <SectionHeader title="Profile" desc="Update your personal information." />

      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-8 flex items-center gap-5"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="group relative h-20 w-20 overflow-hidden rounded-full bg-linear-to-br from-primary to-chart-4 text-2xl font-bold text-primary-foreground"
        >
          <div className="flex h-full w-full items-center justify-center">
            AS
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/40 opacity-0 transition-opacity group-hover:opacity-100">
            <Camera className="h-6 w-6 text-background" />
          </div>
        </motion.div>
        <div>
          <Button variant="outline" size="sm">
            Change photo
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            JPG or PNG. Max 2MB.
          </p>
        </div>
      </motion.div>

      <div className="space-y-5">
        <FieldRow>
          <Field label="First name" defaultValue="Alex" />
          <Field label="Last name" defaultValue="Stone" />
        </FieldRow>
        <FieldRow>
          <Field
            label="Email"
            type="email"
            defaultValue="alex@stone.io"
            icon={Mail}
          />
          <Field label="Phone" defaultValue="+1 (555) 010-2024" icon={Phone} />
        </FieldRow>
        <Field label="Bio" defaultValue="Designer & coffee enthusiast." />

        <SaveBar />
      </div>
    </div>
  );
}

function Field({
  label,
  defaultValue,
  type = "text",
  icon: Icon,
}: {
  label: string;
  defaultValue?: string;
  type?: string;
  icon?: typeof Mail;
}) {
  return (
    <motion.div whileFocus={{ scale: 1.01 }} className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">
        {label}
      </Label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        )}
        <Input
          type={type}
          defaultValue={defaultValue}
          className={Icon ? "pl-9" : ""}
        />
      </div>
    </motion.div>
  );
}

function NotificationsTab() {
  const items = [
    { title: "Order updates", desc: "Shipping and delivery alerts.", on: true },
    { title: "Promotions", desc: "Deals and personalized offers.", on: false },
    { title: "Product news", desc: "New features and releases.", on: true },
    { title: "Weekly digest", desc: "A summary every Sunday.", on: false },
    {
      title: "Security alerts",
      desc: "Login and password activity.",
      on: true,
    },
  ];
  return (
    <div>
      <SectionHeader
        title="Notifications"
        desc="Choose what you want to hear about."
      />
      <div className="space-y-2">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ x: 4 }}
            className="flex items-center justify-between rounded-xl border bg-background p-4"
          >
            <div>
              <p className="text-sm font-medium">{it.title}</p>
              <p className="text-xs text-muted-foreground">{it.desc}</p>
            </div>
            <Switch defaultChecked={it.on} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div>
      <SectionHeader
        title="Security"
        desc="Keep your account safe and sound."
      />
      <div className="space-y-5">
        <Field
          label="Current password"
          type="password"
          defaultValue="••••••••"
        />
        <FieldRow>
          <Field label="New password" type="password" />
          <Field label="Confirm password" type="password" />
        </FieldRow>

        <motion.div
          whileHover={{ y: -2 }}
          className="flex items-center justify-between rounded-xl border bg-linear-to-br from-primary/5 to-chart-4/5 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Two-factor authentication</p>
              <p className="text-xs text-muted-foreground">
                Add an extra layer of security.
              </p>
            </div>
          </div>
          <Switch />
        </motion.div>

        <SaveBar label="Update password" />
      </div>
    </div>
  );
}

function BillingTab() {
  return (
    <div>
      <SectionHeader
        title="Billing"
        desc="Manage your plan and payment methods."
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative mb-6 overflow-hidden rounded-2xl bg-linear-to-br from-primary via-primary to-chart-4 p-6 text-primary-foreground shadow-lg"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-2xl"
        />
        <div className="relative">
          <p className="text-xs uppercase tracking-wider opacity-80">
            Current Plan
          </p>
          <p className="mt-1 text-3xl font-bold">Pro</p>
          <p className="mt-1 text-sm opacity-80">
            $19/month · renews Nov 15, 2026
          </p>
          <div className="mt-5 flex gap-2">
            <Button size="sm" variant="secondary">
              Upgrade
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10"
            >
              Cancel
            </Button>
          </div>
        </div>
      </motion.div>

      <h3 className="mb-3 text-sm font-semibold">Payment methods</h3>
      <motion.div
        whileHover={{ y: -2 }}
        className="flex items-center justify-between rounded-xl border p-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-14 items-center justify-center rounded-md bg-foreground text-xs font-bold text-background">
            VISA
          </div>
          <div>
            <p className="text-sm font-medium">•••• •••• •••• 4242</p>
            <p className="text-xs text-muted-foreground">Expires 09/27</p>
          </div>
        </div>
        <Badge variant="secondary">Default</Badge>
      </motion.div>
    </div>
  );
}

function OrdersTab() {
  const orders = [
    {
      id: "#1042",
      item: "Aurora Headphones",
      date: "Apr 28, 2026",
      status: "Delivered",
      price: "$249",
    },
    {
      id: "#1031",
      item: "Linen Tee — Sand",
      date: "Apr 14, 2026",
      status: "Shipped",
      price: "$48",
    },
    {
      id: "#1017",
      item: "Ceramic Mug Set",
      date: "Mar 30, 2026",
      status: "Delivered",
      price: "$32",
    },
  ];
  return (
    <div>
      <SectionHeader title="Orders" desc="Track your recent purchases." />
      <div className="space-y-3">
        {orders.map((o, i) => (
          <motion.div
            key={o.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.01, y: -2 }}
            className="flex items-center justify-between rounded-xl border bg-background p-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <Package className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold">{o.item}</p>
                <p className="text-xs text-muted-foreground">
                  {o.id} · {o.date}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{o.price}</p>
              <Badge
                variant={o.status === "Delivered" ? "secondary" : "default"}
                className="mt-1 gap-1"
              >
                {o.status === "Delivered" && <Check className="h-3 w-3" />}
                {o.status}
              </Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AddressesTab() {
  const addresses = [
    {
      label: "Home",
      line: "742 Evergreen Terrace",
      city: "Springfield, OR 97477",
      primary: true,
    },
    {
      label: "Work",
      line: "1 Market St, Suite 400",
      city: "San Francisco, CA 94105",
      primary: false,
    },
  ];
  return (
    <div>
      <SectionHeader
        title="Addresses"
        desc="Where should we ship your orders?"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {addresses.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="rounded-xl border bg-background p-4"
          >
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">{a.label}</p>
              {a.primary && <Badge variant="secondary">Primary</Badge>}
            </div>
            <p className="text-sm text-muted-foreground">{a.line}</p>
            <p className="text-sm text-muted-foreground">{a.city}</p>
          </motion.div>
        ))}
        <motion.button
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="flex min-h-[120px] items-center justify-center rounded-xl border-2 border-dashed text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          + Add new address
        </motion.button>
      </div>
    </div>
  );
}

function SaveBar({ label = "Save changes" }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-end gap-3 pt-2"
    >
      <Button variant="ghost">Cancel</Button>
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        <Button>{label}</Button>
      </motion.div>
    </motion.div>
  );
}

export default AccountPage;
