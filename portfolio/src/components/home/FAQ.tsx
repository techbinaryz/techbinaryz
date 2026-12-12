"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useFAQs } from "@/api/user/faq.query";

function FaqSkeletonList() {
  return (
    <div className="w-full space-y-4 max-w-xl mx-auto">
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="animate-pulse space-y-2 pb-4 border-b border-slate-700">
          <div className="h-5 w-2/3 rounded bg-slate-700/60" />
          <div className="h-4 w-5/6 rounded bg-slate-700/40" />
        </div>
      ))}
    </div>
  );
}

export default function FAQ() {
  const { data, isLoading, isError, error, refetch } = useFAQs();
  const faqs = data?.data ?? [];

  // First item stays open by default once data arrives
  const [openItem, setOpenItem] = useState<string>("");

  return (
    <section className="w-full bg-primary-foreground py-20 px-5">
      <div className="2xl:max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[44px] text-base-brand font-bold">
            Frequently Asked Questions
          </h2>
          <p className="text-base-foreground text-[16px] mt-4">
            Answered all frequently asked questions, Still confused?
            <br />
            Feel free to contact us
          </p>
        </div>

        {/* Loading State */}
        {isLoading && <FaqSkeletonList />}

        {/* Error State */}
        {isError && (
          <div className="text-center py-8">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load FAQs"}
            </p>
            <Button
              variant="outline"
              className="mt-4 cursor-pointer"
              onClick={() => refetch()}
            >
              Retry
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && faqs.length === 0 && (
          <p className="text-center text-base-foreground py-8">
            No questions yet. Reach out via the Contact Us page and ask us
            anything.
          </p>
        )}

        {/* FAQ Accordion */}
        {!isLoading && !isError && faqs.length > 0 && (
          <Accordion
            collapsible
            type="single"
            value={openItem || faqs[0]._id}
            onValueChange={setOpenItem}
            className="w-full space-y-4 max-w-xl mx-auto"
          >
            {faqs.map((item) => (
              <AccordionItem
                key={item._id}
                value={item._id}
                className="border-b border-slate-700"
              >
                <AccordionTrigger className="group flex items-center justify-between hover:no-underline [&>svg]:hidden">
                  <span className="text-base-brand">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-slate-400 leading-relaxed text-[15px]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </section>
  );
}
