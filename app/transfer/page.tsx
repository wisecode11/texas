import type { Metadata } from "next";
import { AddressFields, Field, Group, NameFields, RxPage } from "@/components/rx-form";

export const metadata: Metadata = { title: "Transfer" };

export default function Transfer() {
  return (
    <RxPage heading="Transfer" mode="transfer" title="Texas Road Pharmacy Transfer Form">
      <NameFields />
      <Group><Field id="dob" label="Date of Birth" hint="Date" type="date" half autoComplete="bday" /></Group>
      <Group>
        <Field id="phone" label="Phone Number" hint="Please enter a valid phone number." type="tel" placeholder="(000) 000-0000" required half autoComplete="tel" />
        <Field id="email" label="Email" hint="example@example.com" type="email" half autoComplete="email" />
      </Group>
      <AddressFields />
      <Group>
        <Field id="pharmacy-name" label="Current Pharmacy Name" required half />
        <Field id="pharmacy-phone" label="Current Phone Number" hint="Please enter a valid phone number." type="tel" placeholder="(000) 000-0000" required half />
      </Group>
      <Group><Field id="rx-list" label="Please list the prescriptions you want to transfer to Texas Road Pharmacy" required area /></Group>
    </RxPage>
  );
}
