import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, CheckCircle2, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

interface Attendee {
  name: string;
  email: string;
}

const ExcelUploadPage = () => {
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    // Simulate parsing — in production this uses xlsx library
    const mockData: Attendee[] = [
      { name: "Alice Johnson", email: "alice@example.com" },
      { name: "Bob Smith", email: "bob@example.com" },
      { name: "Carol Williams", email: "carol@example.com" },
      { name: "David Brown", email: "david@example.com" },
      { name: "Eva Martinez", email: "eva@example.com" },
    ];
    setAttendees(mockData);
    toast.success(`Parsed ${mockData.length} attendees from ${file.name}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display">Upload Excel</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Upload your attendee list with Name and Email columns.
        </p>
      </div>

      <Card className="border border-border">
        <CardContent className="pt-6">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-12 cursor-pointer hover:border-primary/50 transition-colors group">
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFileUpload} />
            {fileName ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center">
                <CheckCircle2 className="h-12 w-12 mx-auto text-primary mb-3" />
                <p className="font-medium text-foreground">{fileName}</p>
                <p className="text-sm text-muted-foreground mt-1">{attendees.length} attendees parsed</p>
              </motion.div>
            ) : (
              <div className="text-center">
                <FileSpreadsheet className="h-12 w-12 mx-auto text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
                <p className="font-medium text-foreground">Drop your Excel file here</p>
                <p className="text-sm text-muted-foreground mt-1">Supports .xlsx, .xls, .csv</p>
              </div>
            )}
          </label>
        </CardContent>
      </Card>

      {attendees.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Attendee List
              </CardTitle>
              <span className="text-sm text-muted-foreground">{attendees.length} records</span>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>#</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendees.map((a, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                      <TableCell className="font-medium">{a.name}</TableCell>
                      <TableCell className="text-muted-foreground">{a.email}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default ExcelUploadPage;
