import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const mockAttendees = [
  { name: "Alice Johnson", email: "alice@example.com" },
  { name: "Bob Smith", email: "bob@example.com" },
  { name: "Carol Williams", email: "carol@example.com" },
  { name: "David Brown", email: "david@example.com" },
  { name: "Eva Martinez", email: "eva@example.com" },
];

const SendCertificatesPage = () => {
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{ name: string; status: "sent" | "failed" }[]>([]);

  const handleSend = async () => {
    setSending(true);
    setResults([]);
    setProgress(0);

    for (let i = 0; i < mockAttendees.length; i++) {
      await new Promise((r) => setTimeout(r, 600));
      const status = Math.random() > 0.1 ? "sent" : "failed";
      setResults((prev) => [...prev, { name: mockAttendees[i].name, status }]);
      setProgress(((i + 1) / mockAttendees.length) * 100);
    }

    setSending(false);
    toast.success("All certificates processed!");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display">Send Certificates</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Generate and email personalized certificates to all attendees.
        </p>
      </div>

      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Certificate Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-secondary/50 rounded-lg p-4 text-sm space-y-1">
            <p><strong>Template:</strong> Default Certificate</p>
            <p><strong>Attendees:</strong> {mockAttendees.length} loaded</p>
            <p><strong>Dynamic field:</strong> {"{{NAME}}"} auto-injected</p>
          </div>

          {sending && (
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-muted-foreground text-center">{Math.round(progress)}% complete</p>
            </div>
          )}

          <Button
            className="w-full gradient-bg text-primary-foreground"
            disabled={sending}
            onClick={handleSend}
          >
            {sending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending Certificates...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Certificates
              </>
            )}
          </Button>

          {results.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
              {results.map((r, i) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/50">
                  <span className="text-sm font-medium">{r.name}</span>
                  {r.status === "sent" ? (
                    <span className="flex items-center gap-1 text-sm text-primary">
                      <CheckCircle2 className="h-4 w-4" /> Sent
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-sm text-destructive">
                      <XCircle className="h-4 w-4" /> Failed
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SendCertificatesPage;
