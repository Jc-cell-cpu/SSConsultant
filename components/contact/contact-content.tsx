"use client";

import type React from "react";
import { useState } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle,
  Shield,
  Star,
  Send,
  Calendar,
} from "lucide-react";
import Link from "next/link";

const contactInfo = {
  address:
    "Office 301, Business Hub, Andheri East, Mumbai - 400069, Maharashtra",
  phone: "+91 98765 43210",
  email: "contact@gsttaxpro.com",
  whatsapp: "+91 98765 43210",
  hours: {
    weekdays: "Monday - Friday: 9:00 AM - 7:00 PM",
    saturday: "Saturday: 10:00 AM - 4:00 PM",
    sunday: "Sunday: Closed",
  },
};

const serviceOptions = [
  "GST Filing",
  "Income Tax Filing",
  "GST Registration",
  "Tax Advisory",
  "Notice Handling",
  "Business Registration",
  "Annual Returns",
  "Other",
];

export function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to simplify your tax compliance? Our expert team is here to
            help you navigate GST and tax filing with confidence.
          </p>
        </div>

        {/* === Form Section (Full Width) === */}
        <div>
          <Card className="border-2 border-blue-100 dark:border-blue-900 shadow-xl">
            <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-6 mt-0">
              <CardTitle className="text-white text-2xl font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Send className="h-5 w-5 text-white" />
                </div>
                Send us a Message
              </CardTitle>
              <p className="text-blue-100 mt-2 text-lg">
                Fill out the form below and we'll get back to you.
              </p>
            </div>
            <CardContent className="p-6 sm:p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-sm font-semibold">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        className="h-12 border-2 border-border focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className="h-12 border-2 border-border focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-sm font-semibold">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="h-12 border-2 border-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="company"
                        className="text-sm font-semibold"
                      >
                        Company Name
                      </Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) =>
                          handleInputChange("company", e.target.value)
                        }
                        className="h-12 border-2 border-border focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="service"
                      className="text-sm font-semibold mb-2 block"
                    >
                      Service Interest
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        handleInputChange("service", value)
                      }
                    >
                      <SelectTrigger className="h-12 border-2 border-border focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300">
                        <SelectValue placeholder="Select a service you're interested in" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="text-sm font-semibold mb-2 block"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      className="min-h-[120px] border-2 border-border focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300 resize-none"
                      placeholder="Tell us about your requirements..."
                      required
                    />
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800">
                    <div className="text-sm text-muted-foreground space-y-2">
                      <p className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-blue-600" />
                        <strong>Privacy Protected:</strong> Your information is
                        secure and will never be shared.
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <strong>Quick Response:</strong> We'll get back to you
                        within 24 hours.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-lg font-semibold shadow-lg hover:scale-[1.02] transition-all"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Message...
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Send className="w-5 h-5" />
                        Send Message
                      </div>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-foreground mb-8 text-lg leading-relaxed max-w-md mx-auto">
                    Thank you for contacting us. We'll get back to you within 24
                    hours.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Badge variant="secondary" className="px-4 py-2 text-sm">
                      <Clock className="w-4 h-4 mr-2" />
                      Response Time: 24 hours
                    </Badge>
                    <Badge variant="secondary" className="px-4 py-2 text-sm">
                      <Star className="w-4 h-4 mr-2" />
                      Priority Support Available
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* === Info + Hours + Map Section === */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left column with Info + Hours */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Info */}
            <Card className="border-2 border-blue-100 dark:border-blue-900 shadow-lg">
              <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-6">
                <CardTitle className="flex items-center space-x-3 text-white">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xl font-bold">Contact Information</span>
                </CardTitle>
              </div>
              <CardContent className="p-6 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <p>{contactInfo.address}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-emerald-600" />
                  <Link href={`tel:${contactInfo.phone}`}>
                    {contactInfo.phone}
                  </Link>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-teal-600" />
                  <Link href={`mailto:${contactInfo.email}`}>
                    {contactInfo.email}
                  </Link>
                </div>
                <div className="flex items-center gap-4">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                  <Link
                    href={`https://wa.me/${contactInfo.whatsapp.replace(
                      /\s+/g,
                      ""
                    )}`}
                    target="_blank"
                  >
                    {contactInfo.whatsapp}
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="border-2 border-emerald-100 dark:border-emerald-900 shadow-lg">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6">
                <CardTitle className="flex items-center gap-3 text-white">
                  <Clock className="h-5 w-5" />
                  <span className="text-xl font-bold">Business Hours</span>
                </CardTitle>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                  <span>Monday - Friday</span>
                  <span className="font-bold text-emerald-600">
                    9:00 AM - 7:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-teal-50 dark:bg-teal-950/30 rounded-lg">
                  <span>Saturday</span>
                  <span className="font-bold text-teal-600">
                    10:00 AM - 4:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
                  <span>Sunday</span>
                  <span className="font-bold text-red-600">Closed</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column with Map */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-orange-100 dark:border-orange-900 shadow-lg">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6">
                <CardTitle className="flex items-center space-x-3 text-white">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xl font-bold">Find Us</span>
                </CardTitle>
              </div>
              <CardContent className="p-0">
                <div className="w-full h-[400px] relative overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9c676018b43%3A0x75f29d8b8f8b8b8b!2sAndheri%20East%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="GST & Tax Pro Office Location"
                    className="rounded-b-lg"
                  />
                </div>
                <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30">
                  <p className="text-sm text-muted-foreground text-center">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Office 301, Business Hub, Andheri East, Mumbai - 400069
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
