import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="rounded-[1.75rem] border-2 border-foreground/10 bg-card px-6 shadow-soft">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`item-${i}`} className="last:border-b-0">
          <AccordionTrigger className="py-5 text-left font-display text-base font-extrabold hover:text-primary hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
