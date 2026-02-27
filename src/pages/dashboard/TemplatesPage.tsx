import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, Award, Ticket, Trash2, ZoomIn, ZoomOut, Move } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const FONT_OPTIONS = [
  "Space Grotesk",
  "Inter",
  "Arial",
  "Georgia",
  "Times New Roman",
  "Courier New",
  "Verdana",
  "Trebuchet MS",
  "Palatino Linotype",
  "Garamond",
  "Comic Sans MS",
  "Impact",
];

const TemplatesPage = () => {
  const [certTemplate, setCertTemplate] = useState<string | null>(null);
  const [passBg, setPassBg] = useState<string | null>(null);
  const [certFont, setCertFont] = useState("Space Grotesk");
  const [certColor, setCertColor] = useState("#1a1a2e");
  const [certFontSize, setCertFontSize] = useState(24);
  const [nameX, setNameX] = useState(50);
  const [nameY, setNameY] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const [eventTitle, setEventTitle] = useState("Tech Nexus Summit 2026");
  const [eventDate, setEventDate] = useState("March 15, 2026");
  const [eventVenue, setEventVenue] = useState("Innovation Center, Silicon Valley");

  const handleBgUpload = (type: "cert" | "pass") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (type === "cert") {
        setCertTemplate(url);
      } else {
        setPassBg(url);
      }
      toast.success(`${type === "cert" ? "Certificate template" : "Pass background"} uploaded!`);
    }
  };

  const handleDeleteTemplate = (type: "cert" | "pass") => {
    if (type === "cert") {
      setCertTemplate(null);
      toast.success("Certificate template removed.");
    } else {
      setPassBg(null);
      toast.success("Pass background removed.");
    }
  };

  const getPositionFromEvent = useCallback((e: React.MouseEvent) => {
    if (!previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setNameX(Math.round(x));
    setNameY(Math.round(y));
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    getPositionFromEvent(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    getPositionFromEvent(e);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setCertFontSize((prev) => {
      const delta = e.deltaY > 0 ? -1 : 1;
      return Math.max(8, Math.min(96, prev + delta));
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display">Template Editor</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Design your certificate and event pass templates.
        </p>
      </div>

      <Tabs defaultValue="certificate">
        <TabsList>
          <TabsTrigger value="certificate" className="gap-2">
            <Award className="h-4 w-4" /> Certificate
          </TabsTrigger>
          <TabsTrigger value="pass" className="gap-2">
            <Ticket className="h-4 w-4" /> Event Pass
          </TabsTrigger>
        </TabsList>

        <TabsContent value="certificate" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Settings */}
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="font-display text-lg">Certificate Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Upload Certificate Template</Label>
                  <label className="flex items-center justify-center border-2 border-dashed border-border rounded-lg p-8 cursor-pointer hover:border-primary/50 transition-colors">
                    <input type="file" accept="image/*" className="hidden" onChange={handleBgUpload("cert")} />
                    <div className="text-center">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Click to upload your complete template</p>
                      <p className="text-xs text-muted-foreground mt-1">Only the name will be placed on it</p>
                    </div>
                  </label>
                </div>
                <div>
                  <Label className="text-sm font-medium">Name Font Family</Label>
                  <Select value={certFont} onValueChange={setCertFont}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FONT_OPTIONS.map((font) => (
                        <SelectItem key={font} value={font}>
                          <span style={{ fontFamily: font }}>{font}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium">Name Font Size ({certFontSize}px)</Label>
                  <Input type="number" value={certFontSize} onChange={(e) => setCertFontSize(Number(e.target.value))} className="mt-1" min={8} max={96} />
                </div>
                <div>
                  <Label className="text-sm font-medium">Name Font Color</Label>
                  <div className="flex gap-2 mt-1">
                    <input type="color" value={certColor} onChange={(e) => setCertColor(e.target.value)} className="h-10 w-10 rounded border border-border cursor-pointer" />
                    <Input value={certColor} onChange={(e) => setCertColor(e.target.value)} className="flex-1" />
                  </div>
                </div>
                <div className="rounded-lg bg-muted/50 p-3 space-y-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Move className="h-4 w-4" /> Position: {nameX}% X, {nameY}% Y
                  </div>
                  <p className="text-xs text-muted-foreground">Drag the name in the preview to reposition</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ZoomIn className="h-3 w-3" /><ZoomOut className="h-3 w-3" /> Scroll on preview to resize
                  </div>
                </div>
                <Button className="w-full gradient-bg text-primary-foreground">Save Template</Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border border-border overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-display text-lg">Live Preview</CardTitle>
                  {certTemplate && (
                    <Button
                      variant="destructive"
                      size="sm"
                      className="gap-1"
                      onClick={() => handleDeleteTemplate("cert")}
                    >
                      <Trash2 className="h-4 w-4" /> Delete
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <div
                    ref={previewRef}
                    className="aspect-[1.414/1] rounded-lg border border-border relative overflow-hidden select-none"
                    style={{
                      backgroundImage: certTemplate ? `url(${certTemplate})` : undefined,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundColor: certTemplate ? undefined : "hsl(var(--secondary))",
                      cursor: isDragging ? "grabbing" : "grab",
                    }}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onWheel={handleWheel}
                  >
                    {!certTemplate && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <p className="text-sm text-muted-foreground">Upload a template to preview</p>
                      </div>
                    )}
                    <p
                      className="absolute font-semibold font-display whitespace-nowrap pointer-events-none"
                      style={{
                        left: `${nameX}%`,
                        top: `${nameY}%`,
                        transform: "translate(-50%, -50%)",
                        fontFamily: certFont,
                        color: certColor,
                        fontSize: `${certFontSize}px`,
                      }}
                    >
                      {"{{NAME}}"}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Click & drag to move name • Scroll to resize
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        <TabsContent value="pass" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="font-display text-lg">Event Pass Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Pass Background</Label>
                  <label className="flex items-center justify-center border-2 border-dashed border-border rounded-lg p-8 cursor-pointer hover:border-primary/50 transition-colors">
                    <input type="file" accept="image/*" className="hidden" onChange={handleBgUpload("pass")} />
                    <div className="text-center">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Click to upload background</p>
                    </div>
                  </label>
                </div>
                <div>
                  <Label className="text-sm font-medium">Event Title</Label>
                  <Input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Date</Label>
                  <Input value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Venue</Label>
                  <Input value={eventVenue} onChange={(e) => setEventVenue(e.target.value)} className="mt-1" />
                </div>
                <Button className="w-full gradient-bg text-primary-foreground">Save Template</Button>
              </CardContent>
            </Card>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border border-border overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-display text-lg">Live Preview</CardTitle>
                  {passBg && (
                    <Button
                      variant="destructive"
                      size="sm"
                      className="gap-1"
                      onClick={() => handleDeleteTemplate("pass")}
                    >
                      <Trash2 className="h-4 w-4" /> Delete
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <div
                    className="aspect-[3/4] max-w-xs mx-auto rounded-xl border border-border flex flex-col items-center justify-between p-6 relative overflow-hidden"
                    style={{
                      backgroundImage: passBg ? `url(${passBg})` : undefined,
                      backgroundSize: "cover",
                      backgroundColor: passBg ? undefined : "hsl(var(--secondary))",
                    }}
                  >
                    <div className="text-center z-10 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-widest gradient-text">Tech Nexus</p>
                      <h3 className="text-lg font-bold font-display">{eventTitle}</h3>
                      <p className="text-xs text-muted-foreground">{eventDate}</p>
                      <p className="text-xs text-muted-foreground">{eventVenue}</p>
                    </div>
                    <div className="text-center z-10 space-y-3">
                      <p className="text-lg font-semibold font-display">{"{{NAME}}"}</p>
                      <div className="bg-foreground/5 rounded-lg px-4 py-2">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Pass Code</p>
                        <p className="text-xs font-mono font-medium">{"{{PASS_ID}}"}</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground z-10">Event Pass • Tech Nexus</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TemplatesPage;
