import type { Metadata } from "next";
import Image from "next/image";
import { PageMotion } from "@/components/page-motion";
import { Panels } from "@/components/panels";
import { Button } from "@/components/ui";
import { telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Compounding" };

const specialties = [
  { img: "dermatology", name: "Dermatology", body: ["Our compounding pharmacists can improve both the aesthetic and therapeutic characteristics of individually customized medications, providing alternatives and unique advantages for the dermatology industry. We precisely compound medications into cosmetically appealing topical creams, sprays, and powders, and also create customized oral dosage medications."] },
  { img: "dental", name: "Dental", body: ["Trips to the dentist do not have to include unnecessary anxiety or discomfort. One of the best tools to fight these fears is pharmacy compounding. Due to its variety of patients, dentistry is an ideal arena for compounded medications. From an eight-year-old getting a cavity filled to an 80-year-old getting fitted for dentures, each patient is unique and may benefit from custom-compounded medication."] },
  { img: "hormone-replacement", name: "Hormone Replacement", body: ["Anyone who has been through puberty knows that hormones have a powerful effect on one’s body. Hormones affect many areas of your health, including your mood, metabolism, and sexual and reproductive function.", "Working closely with our patient and his or her healthcare provider, we can help our patient start and maintain a hormone replacement regimen that brings their hormones back into balance and closely mimics what their body has been doing naturally for years."] },
  { img: "pain", name: "Pain Management", body: ["Acute pain easily can evolve into chronic pain, which can become difficult to treat. Many commonly prescribed pain relief medications temporarily help relieve the symptoms associated with chronic conditions such as arthritis, fibromyalgia, migraine headaches, and other nerve and muscle pain, but they can also result in unwanted side effects. Many patients taking these medications come to accept these conditions as part of daily life, but they may find a better solution through personalized pain compounding."] },
  { img: "pediatrics", name: "Pediatrics", body: ["It’s no secret that most kids don’t like taking medicine. There’s nothing fun about being sick, and taking medicine just seems to make it worse. But it doesn’t have to be that way. One of the best ways to make med time less stressful, involves pediatric compounding. From flavoring medications so they taste better to providing individualized strengths and dosage forms, a compounding pharmacist can help make medication time easier and less stressful for your child – and you!"] },
  { img: "veterinary", name: "Veterinary", body: ["If you are like most pet owners you hate seeing your pet sick and you may hate the headache of getting them to take their medication even more. However, some mass produced medications are simply not fit for your pet. Most commercially available medications are formulated based on averages that may not represent your pet. Just like people, your pet may be particular with the form of medication they are willing to take. Talk with us today about pet compounding and we can turn medication time into a treat."] },
  { img: "podiatry", name: "Podiatry", body: ["We put a lot of pressure on our feet, and we often take them for granted until they start to ache. Foot ailments can range from an annoying itch to an extreme pain, and conditions like diabetes and arthritis can make foot problems worse.", "With podiatry compounding, your feet are in good hands. Whether you need targeted relief through a high-concentrated topical cream or an oral solution that will deliver medicine through the bloodstream, we will find a convenient and efficient solution to your concern."] },
  { img: "sports-joggers", name: "Sports Medicine", body: ["Whether you're a workout enthusiast who needs to soothe aches, a high school player recovering from a sport injury, or a weekend warrior trying to ease pain during the work week, compounding can provide serious benefits for every kind of athlete. Our pharmacists can combine various drugs into a single dosage form to combat nerve pain, customize topical antifungal medications, or formulate special preparations to heal blisters or calluses."] },
];

export default function Compounding() {
  return (
    <PageMotion>
      <section data-fx="zoom" className="on-dark relative h-svh min-h-[620px] overflow-hidden bg-deep text-white">
        <Image src="/pics/compounding.jpg" alt="Mixing an orange medication by hand" width={2000} height={1333} preload sizes="100vw" className="cover settle object-[60%_50%]" />
        <div className="absolute inset-0 bg-[rgb(23_24_27/0.5)]" />
        <h1 className="absolute inset-0 flex flex-col items-center justify-center text-center font-display font-semibold text-[clamp(3.4rem,11vw,12.5rem)] leading-[0.95] tracking-[-0.045em]">
          <span data-part className="block pb-[0.14em] unveil">Compounding</span>
          <span data-part className="rise mt-8 block font-sans text-[clamp(1.1rem,1.6vw,1.6rem)] font-semibold tracking-normal text-gold [animation-delay:.6s]">Medicine as Unique as You</span>
        </h1>
      </section>

      <section className="pad py-28 lg:py-44">
        <p data-fx="read" className="max-w-[24em] font-display text-[clamp(1.7rem,3.3vw,3.5rem)] leading-[1.2] font-semibold tracking-[-0.035em]">Pharmacy compounding is the complex science of preparing <em className="accent">customized medications</em> for patients who require medication strengths, dosages, and forms which are not available from traditionally sold medications.</p>
        <div data-up className="mt-14 flex flex-wrap items-center justify-between gap-8 border-t border-line pt-10">
          <p className="lead max-w-[32em]">Compounding can benefit everyone - men, women, seniors, children and even pets!</p>
          <Button href={telHref}>Call About Compounding</Button>
        </div>
      </section>

      <section className="bg-mist px-3 py-24 lg:px-5 lg:py-36">
        <h2 data-lines className="pad t1 mb-12 px-[clamp(8px,4vw,72px)]! lg:mb-16">Compounding <em className="accent">Specialties</em></h2>
        <div data-up><Panels tall="min(84svh,820px)" items={specialties.map((s) => ({ title: s.name, img: `/pics/${s.img}-card.jpg`, focus: "object-[50%_30%]", href: "/contact", text: s.body.join(" ") }))} /></div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="pad flex flex-col items-start justify-center gap-10 py-24 lg:py-36">
          <h2 data-lines className="t1">Interested In <em className="accent">Learning More?</em></h2>
          <Button href="/contact">Contact Us</Button>
        </div>
        <div data-fx="unfold" className="relative min-h-[380px] overflow-hidden"><Image src="/pics/vials.jpg" alt="Amber medicine bottles and a bottle of orange liquid" width={2000} height={1333} sizes="(min-width: 64rem) 50vw, 100vw" className="cover object-[60%_50%]" /></div>
      </section>
    </PageMotion>
  );
}
