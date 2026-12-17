"use client";

import { Button } from "@/components/ui/button";
import { useFAQs } from "@/api/user/faq.query";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="flex flex-col gap-2 py-6 border-b border-slate-200">
      <p className="font-semibold text-base-brand text-sm leading-snug">{question}</p>
      <p className="text-sm text-base-foreground/70 leading-relaxed">{answer}</p>
    </div>
  );
}

function FaqSkeletonList() {
  return (
    <div className="flex gap-10">
      <div className="flex-1 flex flex-col">
        {[0, 1, 2].map((n) => (
          <div key={n} className="animate-pulse flex flex-col gap-2 py-6 border-b border-slate-200">
            <div className="h-5 w-2/3 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-5/6 rounded bg-slate-100" />
          </div>
        ))}
      </div>
      <div className="flex-1 flex flex-col">
        {[0, 1, 2].map((n) => (
          <div key={n} className="animate-pulse flex flex-col gap-2 py-6 border-b border-slate-200">
            <div className="h-5 w-1/2 rounded bg-slate-200" />
            <div className="h-4 w-5/6 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FAQ() {
  const { data, isLoading, isError, error, refetch } = useFAQs();
  const faqs = data?.data ?? [];

  const mid = Math.ceil(faqs.length / 2);
  const leftCol = faqs.slice(0, mid);
  const rightCol = faqs.slice(mid);

  return (
    <section className="w-full bg-white py-20 px-5 border-t border-slate-200">
      <div className="xl:max-w-6xl mx-auto">

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            <h2 className="text-4xl font-bold text-base-brand shrink-0 lg:w-48">Questions</h2>
            <div className="flex-1"><FaqSkeletonList /></div>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-8">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load FAQs"}
            </p>
            <Button variant="outline" className="mt-4 cursor-pointer" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && faqs.length === 0 && (
          <p className="text-center text-base-foreground py-8">
            No questions yet. Reach out via the Contact Us page and ask us anything.
          </p>
        )}

        {/* FAQ */}
        {!isLoading && !isError && faqs.length > 0 && (
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            {/* Left: title */}
            <h2 className="text-4xl font-bold text-base-brand shrink-0 lg:w-48">Questions</h2>

            {/* Right: two independent columns */}
            <div className="flex-1 flex flex-col md:flex-row gap-x-10">
              <div className="flex-1 flex flex-col border-t border-slate-200">
                {leftCol.map((item) => (
                  <FaqItem key={item._id} question={item.question} answer={item.answer} />
                ))}
              </div>
              <div className="flex-1 flex flex-col border-t border-slate-200">
                {rightCol.map((item) => (
                  <FaqItem key={item._id} question={item.question} answer={item.answer} />
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
