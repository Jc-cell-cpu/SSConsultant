import { TextReveal } from "@/components/ui/text-reveal";
import { Upload, Search, FileCheck, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Documents",
    description:
      "Securely upload your financial documents and tax-related information through our portal.",
  },
  {
    icon: Search,
    title: "Expert Review",
    description:
      "Our certified tax professionals review your documents for accuracy and completeness.",
  },
  {
    icon: FileCheck,
    title: "File Returns",
    description:
      "We prepare and file your tax returns with maximum deductions and full compliance.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description:
      "Monitor your filing status and receive updates through our client dashboard.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-blue-50/30 dark:to-blue-950/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Simple 4-Step Process
            </h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our streamlined process makes tax filing effortless. From document
              upload to final submission, we handle everything with precision
              and care.
            </p>
          </TextReveal>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connection Line */}
          {/* <div className="hidden lg:block absolute top-20 left-1/2 right-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-300 to-transparent dark:via-blue-600 transform -translate-x-1/2" /> */}
          {/* <div className="hidden lg:block absolute top-20 left-16 right-16 h-0.5 bg-gradient-to-r from-blue-200 via-emerald-300 to-teal-300 dark:from-blue-700 dark:via-emerald-600 dark:to-teal-600" /> */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <TextReveal key={step.title} delay={index * 200}>
                <div className="relative text-center group">
                  {/* Step Icon Container */}
                  <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-blue-500 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                    <step.icon className="h-9 w-9 text-white" />

                    {/* Step Number Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
                      {index + 1}
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="space-y-3 group-hover:transform group-hover:scale-105 transition-all duration-300">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </TextReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
