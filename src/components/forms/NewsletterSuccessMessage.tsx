import React from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function NewsletterSuccessMessage() {
  return (
    <div className="bg-[#E8F3EF] border border-[#b2d8c8] rounded-2xl p-8 text-center flex flex-col items-center gap-4">
      <CheckCircle className="w-12 h-12 text-[#2F5D50]" />
      <h3 className="text-xl font-bold text-[#102A43]">You&apos;re signed up!</h3>
      <p className="text-[#64748B] max-w-md">
        Thanks — you&apos;re signed up for Baylee Estates and local community updates. In
        production, this would be connected to the site owner&apos;s email platform or CRM.
      </p>
      <p className="text-xs text-[#64748B] italic">
        We respect your inbox. Updates are occasional and relevant. You can unsubscribe at any
        time.
      </p>
      <Button variant="coral" href="/homes-for-sale">
        Request Current Homes for Sale
      </Button>
    </div>
  );
}
