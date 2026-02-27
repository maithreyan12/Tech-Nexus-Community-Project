import { motion } from "framer-motion";
import { FileSpreadsheet, Award, Ticket, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { label: "Templates", value: "2", icon: FileSpreadsheet, color: "bg-primary/10 text-primary" },
  { label: "Certificates Sent", value: "0", icon: Award, color: "bg-primary/10 text-primary" },
  { label: "Passes Sent", value: "0", icon: Ticket, color: "bg-primary/10 text-primary" },
  { label: "Total Attendees", value: "0", icon: Users, color: "bg-primary/10 text-primary" },
];

const DashboardOverview = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-display">Welcome back 👋</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Here's an overview of your Tech Nexus automation platform.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.color}`}>
                  <s.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold font-display">{s.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="font-display">Quick Start Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>1. Go to <strong>Templates</strong> to create or upload your certificate and event pass designs.</p>
          <p>2. Navigate to <strong>Upload Excel</strong> and drop in your attendee list (Name & Email).</p>
          <p>3. Use <strong>Send Passes</strong> before the event or <strong>Send Certificates</strong> after.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
