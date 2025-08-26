import { Card, CardContent } from "@/components/ui/card"
import { TextReveal } from "@/components/ui/text-reveal"
import { AlertTriangle, Shield, FileText } from "lucide-react"

export function ComplianceDisclaimer() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <TextReveal>
          <Card className="border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Important Compliance Information</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      <strong>Professional Services:</strong> All tax filing and advisory services are provided by
                      qualified Chartered Accountants and tax professionals. We maintain the highest standards of
                      professional conduct and confidentiality.
                    </p>
                    <p>
                      <strong>Accuracy Guarantee:</strong> While we strive for 100% accuracy in all filings, clients are
                      responsible for providing complete and accurate information. We recommend reviewing all documents
                      before submission.
                    </p>
                    <p>
                      <strong>Regulatory Compliance:</strong> Our services are designed to meet current Indian tax
                      regulations. Tax laws may change, and we'll notify you of any impacts to your filings or
                      compliance requirements.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-emerald-600" />
                  <span className="text-sm font-medium">Licensed & Insured</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium">Regulatory Compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  <span className="text-sm font-medium">Risk Assessed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TextReveal>
      </div>
    </section>
  )
}
