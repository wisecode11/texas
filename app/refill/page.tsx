import type { Metadata } from "next";
import { AddressFields, Field, Group, NameFields, RxPage } from "@/components/rx-form";

export const metadata: Metadata = { title: "Refill" };

export default function Refill() {
  return (
    <RxPage heading="Refill" mode="refill" title="Texas Road Pharmacy Refill Form">
      <NameFields />
      <div className="sm:w-[48%]">
        <div className="mt-9"><Field id="dob" label="Date of Birth" hint="Date" type="date" required autoComplete="bday" /></div>
        <div className="mt-9"><Field id="phone" label="Phone Number" hint="Please enter a valid phone number." type="tel" placeholder="(000) 000-0000" required autoComplete="tel" /></div>
        <div className="mt-9"><Field id="email" label="Email" hint="example@example.com" type="email" autoComplete="email" /></div>
      </div>
      <AddressFields />
      <Group><Field id="rx-numbers" label="Prescription Numbers (one per line)" required area /></Group>
      <Group><Field id="comments" label="Additional Comments" area /></Group>
    </RxPage>
  );
}
