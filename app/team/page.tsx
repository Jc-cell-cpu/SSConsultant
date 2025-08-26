import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { TeamGrid } from "@/components/team/team-grid";
import { TextReveal } from "@/components/ui/text-reveal";

const owner = {
  name: "CA Rajesh Kumar",
  role: "Founder & Managing Director",
  bio: "15+ years experience in taxation and business advisory. Expert in GST, Income Tax, and Corporate Law.",
  image: "/ca-rajesh-founder.png",
  linkedin: "https://linkedin.com/in/rajeshkumar-ca",
  email: "rajesh@gsttaxpro.com",
};

const teamMembers = [
  {
    name: "CA Priya Sharma",
    role: "Senior Tax Consultant",
    bio: "Expert in GST compliance and indirect taxation with 8+ years experience.",
    image: "/ca-priya-sharma.png",
    linkedin: "https://linkedin.com/in/priyasharma-ca",
    email: "priya@gsttaxpro.com",
  },
  {
    name: "Amit Patel",
    role: "Tax Associate",
    bio: "Specialized in individual and corporate income tax with strong analytical skills.",
    image: "/amit-patel-associate.png",
    linkedin: "https://linkedin.com/in/amitpatel-tax",
    email: "amit@gsttaxpro.com",
  },
  {
    name: "Sunita Agarwal",
    role: "Compliance Manager",
    bio: "Ensures timely compliance across all regulations with meticulous attention to detail.",
    image: "/sunita-agarwal-manager.png",
    linkedin: "https://linkedin.com/in/sunitaagarwal-compliance",
    email: "sunita@gsttaxpro.com",
  },
  {
    name: "Vikram Singh",
    role: "Business Advisor",
    bio: "Strategic business and financial advisory services for growing enterprises.",
    image: "/vikram-singh-advisor.png",
    linkedin: "https://linkedin.com/in/vikramsingh-advisor",
    email: "vikram@gsttaxpro.com",
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <TextReveal>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                Meet Our Expert Team
              </h1>
            </TextReveal>
            <TextReveal delay={200}>
              <p className="text-xl text-muted-foreground">
                Our team of certified professionals brings decades of combined
                experience in taxation, compliance, and business advisory
                services.
              </p>
            </TextReveal>
          </div>
        </section>
        <TeamGrid featuredFirst={owner} members={teamMembers} />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
