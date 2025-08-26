import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { TextReveal } from "@/components/ui/text-reveal"

const faqs = [
  {
    question: "What's included in the monthly GST filing service?",
    answer:
      "Our GST filing service includes preparation and submission of GSTR-1, GSTR-3B, and other applicable returns. We also handle input tax credit reconciliation, late fee calculations, and provide compliance alerts to ensure you never miss a deadline.",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer:
      "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will take effect at the start of your next billing cycle. We'll prorate any charges accordingly.",
  },
  {
    question: "What happens if I exceed my monthly filing limit?",
    answer:
      "If you exceed your plan's filing limit, we'll charge ₹500 per additional filing for Starter and Growth plans, and ₹300 per additional filing for Business plans. We'll notify you before processing any additional charges.",
  },
  {
    question: "Do you provide support for tax notices and assessments?",
    answer:
      "Yes, Growth and higher plans include notice handling assistance. Our experts will help you respond to tax notices, prepare for assessments, and represent you before tax authorities when needed.",
  },
  {
    question: "Is there a setup fee or long-term contract?",
    answer:
      "No setup fees and no long-term contracts required. You can start with any plan and cancel anytime with 30 days notice. We believe in earning your business through excellent service, not binding contracts.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major payment methods including bank transfers, UPI, credit/debit cards, and digital wallets. Payments are processed securely and you'll receive detailed invoices for all transactions.",
  },
  {
    question: "Do you offer refunds if I'm not satisfied?",
    answer:
      "We offer a 30-day money-back guarantee for new customers. If you're not completely satisfied with our service within the first 30 days, we'll provide a full refund, no questions asked.",
  },
]

export function PricingFAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground">
              Got questions about our pricing or services? Here are the most common questions we receive.
            </p>
          </TextReveal>
        </div>

        <TextReveal delay={400}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border rounded-lg px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TextReveal>
      </div>
    </section>
  )
}
