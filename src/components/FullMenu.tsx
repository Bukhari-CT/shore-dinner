"use client";

import { fullMenu } from "@/data/menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FullMenu() {
    return (
        <div className="w-full mt-16 max-w-5xl mx-auto" id="full-menu">
            <h2 className="font-display text-3xl font-bold text-center mb-8 text-foreground">
                Full <span className="text-primary">Menu</span>
            </h2>

            <Tabs defaultValue={fullMenu[0].category} className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0 mb-8 overflow-x-auto hide-scrollbar flex h-auto">
                    {fullMenu.map((category) => (
                        <TabsTrigger
                            key={category.category}
                            value={category.category}
                            className="relative rounded-none border-b-2 border-transparent bg-transparent px-4 pb-3 pt-2 font-body font-semibold text-muted-foreground shadow-none transition-none focus-visible:ring-0 data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:bg-transparent whitespace-nowrap"
                        >
                            {category.category}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {fullMenu.map((category) => (
                    <TabsContent key={category.category} value={category.category} className="space-y-12 animate-in fade-in-50 duration-500">
                        {category.sections.map((section, idx) => (
                            <div key={idx} className="space-y-6">
                                <div>
                                    <h3 className="font-display text-2xl font-bold text-foreground border-b border-border pb-2 mb-2 inline-block">
                                        {section.title}
                                    </h3>
                                    {section.note && (
                                        <p className="text-sm font-body text-muted-foreground italic">{section.note}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {section.items.map((item, itemIdx) => (
                                        <div key={itemIdx} className="group relative bg-card/30 hover:bg-card/80 p-4 rounded-xl transition-all duration-300 border border-transparent hover:border-border hover:shadow-sm">
                                            <div className="flex justify-between items-start gap-3 relative z-10">
                                                <div className="flex-1">
                                                    <h4 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                                                    {item.description && (
                                                        <p className="font-body text-sm text-muted-foreground leading-snug mt-1 line-clamp-2">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="font-display font-bold text-primary text-lg whitespace-nowrap bg-primary/10 px-3 py-1 rounded-full">
                                                    {item.price}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
