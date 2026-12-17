/**
 * faq.ts — Frequently Asked Questions for Precision Spinal Care
 */

export interface FaqItem {
  question: string;
  answer: string;
  featured?: boolean;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
  {
    id: 'structural-care',
    title: 'Structural Care & Technique',
    items: [
      {
        question: 'How is structural corrective chiropractic different from traditional chiropractic?',
        answer:
          'Traditional chiropractic often focuses on temporary relief at the sore spot. At Precision Spinal Care, Dr. Taylor Mainous uses objective analytics, hands-on evaluation, and 3D imaging to locate and correct the underlying structural shift in your spine so the correction holds.',
        featured: true,
      },
      {
        question: 'Do adjustments involve twisting, cracking, or popping the neck?',
        answer:
          'No. Our upper cervical and structural corrections are gentle, low-force, and calculated for your specific anatomy. There is no twisting, cracking, or popping of the neck, and we only adjust when imaging and exam findings show a joint is out of alignment.',
        featured: true,
      },
      {
        question: 'How do I know if my spine is actually improving?',
        answer:
          'Rather than guessing based only on how you feel on a given day, we measure your progress objectively. Follow-up exams and imaging allow us to check whether your correction is holding and show you measurable improvement over time.',
      },
    ],
  },
  {
    id: 'diagnostics-technology',
    title: 'Diagnostics & Technology',
    items: [
      {
        question: 'What is 3D CBCT imaging and why do you use it?',
        answer:
          'In-house Cone Beam CT (CBCT) captures a detailed three-dimensional view of each joint in your cervical spine — something a flat X-ray cannot show. Dr. Taylor uses those exact measurements to plan your correction and verify structural changes objectively.',
        featured: true,
      },
      {
        question: 'What is a Neuro Scan?',
        answer:
          'A Neuro Scan uses non-invasive, objective testing — including thermal scanning, static EMG, and heart rate variability (HRV) — to measure how stress and spinal shifts are affecting your nervous system. We review your scan results together so you see exactly what we see.',
        featured: true,
      },
      {
        question: 'What therapies do you use for neuropathy and nerve symptoms?',
        answer:
          'Alongside structural spinal correction to address where nerves originate, we use non-invasive low-level light and infrared therapy aimed at supporting circulation and calming inflamed tissue in the hands or feet.',
      },
    ],
  },
  {
    id: 'conditions-family',
    title: 'Conditions, Family & Regenerative Care',
    items: [
      {
        question: 'What conditions can Precision Spinal Care help with?',
        answer:
          'In addition to back and neck pain, our structural corrective care helps patients with migraines and headaches, sciatica, vertigo, neuropathy, scoliosis, disc injuries, whiplash and auto or work injuries, sports injuries, shoulder pain, arm and leg pain, and carpal tunnel — as well as proactive wellness care.',
        featured: true,
      },
      {
        question: 'Is chiropractic care safe for children and during pregnancy?',
        answer:
          'Yes. Pediatric care uses gentle, child-specific techniques tailored to a developing nervous system — supporting comfort and regulation for concerns like colic, ear infections, sensory processing, and posture. Prenatal care is adapted to each trimester to gently relieve back pain, pelvic stress, and sciatica.',
        featured: true,
      },
      {
        question: 'Who is Chelsea and what regenerative treatments do you offer?',
        answer:
          'Chelsea, Dr. Taylor’s wife, is an advanced nurse practitioner at Precision Spinal Care who specializes in Regenerative Joint-related treatments and also meets with patients during wellness visits.',
      },
      {
        question: 'What if my condition needs medical or surgical care instead?',
        answer:
          'We maintain an honest scope of care. If your exam or imaging shows that your vertigo, disc injury, scoliosis, carpal tunnel, or another concern requires a medical workup or surgical opinion, Dr. Taylor will tell you clearly and refer you rather than adjust through it.',
      },
    ],
  },
  {
    id: 'visits-scheduling',
    title: 'Visits, Location & Scheduling',
    items: [
      {
        question: 'What can I expect at my first visit?',
        answer:
          'Your visit begins with a consultation and objective evaluation, which may include in-house 3D CBCT imaging or a Neuro Scan depending on your needs. Dr. Taylor walks through the findings with you and creates a customized corrective plan backed by measurable data.',
      },
      {
        question: 'Where are you located and what are your office hours?',
        answer:
          'We are located at 10005 Fremont Pike, Perrysburg, OH 43551. Office hours are Monday and Thursday 8:00am–12:00pm and 2:00pm–5:30pm, Tuesday and Friday 8:00am–12:00pm, and Wednesday 3:30pm–6:00pm. We are closed Saturday and Sunday.',
      },
      {
        question: 'How do I book an appointment?',
        answer:
          'You can call our office directly at (419) 873-7223 or fill out the Request an Appointment form on our homepage, and our team will reach out to schedule your visit.',
      },
    ],
  },
];

export const allFaqs: FaqItem[] = faqCategories.flatMap((category) => category.items);

export const featuredFaqs: FaqItem[] = allFaqs.filter((item) => item.featured);
