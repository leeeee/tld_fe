import { StatRow } from "@/components/shared/stat-row";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { statGroups } from "@/lib/mock-build-data";

export function StatsPanel() {
  return (
    <Card className="overflow-hidden rounded-xl border border-white/10 bg-[#13161B] shadow-none">
      <Tabs defaultValue="stat" className="w-full">
        <CardHeader className="p-6 pb-4">
          <div className="rounded-[10px] border border-[#22262F] bg-[#0C0E12] p-1">
            <TabsList className="grid h-9 w-full grid-cols-2 rounded-md bg-transparent p-0 text-[#94979C]">
              <TabsTrigger
                value="stat"
                className="rounded-md text-[0.875rem] font-semibold data-[state=active]:bg-[#373A41] data-[state=active]:text-[#CECFD2] data-[state=active]:shadow-none"
              >
                Stat
              </TabsTrigger>
              <TabsTrigger
                value="cal"
                className="rounded-md text-[0.875rem] font-semibold data-[state=active]:bg-[#373A41] data-[state=active]:text-[#CECFD2] data-[state=active]:shadow-none"
              >
                Cal
              </TabsTrigger>
            </TabsList>
          </div>
        </CardHeader>
        <CardContent className="px-6 pb-6 pt-0">
          <TabsContent value="stat" className="mt-0">
            <ScrollArea className="h-[484px] pr-2">
              <div className="flex flex-col gap-5">
                {statGroups.map((group) => (
                  <section key={group.title} className="flex flex-col gap-2">
                    <h3 className="text-xs font-medium text-[#8A8A8A]">{group.title}</h3>
                    <div className="bg-[#0C0E12] px-3 py-1">
                      {group.rows.map((row) => (
                        <StatRow key={row.label} label={row.label} value={row.value} strong={row.value.includes("530") || row.value.includes("119")} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="cal" className="mt-0">
            <div className="flex h-[484px] items-center justify-center bg-[#0C0E12] px-8 text-center text-sm text-[#545454]">
              Calculation breakdown will appear here after a build is selected.
            </div>
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
