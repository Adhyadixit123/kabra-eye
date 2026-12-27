import type { AeoArticle } from "@/data/aeo";

const evidence = {
  terminology: { label: "Joint journal editorial: scientific KLEx nomenclature", href: "https://pubmed.ncbi.nlm.nih.gov/37867283/" },
  nova: { label: "SCHWIND: SmartSight NOVA and CenTrax specifications", href: "https://www.eye-tech-solutions.com/en/products/technologies/smartsight-nova" },
  atos: { label: "SCHWIND: ATOS design and treatment features", href: "https://www.eye-tech-solutions.com/schwind-atos" },
  smartsight: { label: "SCHWIND: SmartSight procedure", href: "https://www.eye-tech-solutions.com/smartsight" },
  zeiss: { label: "ZEISS: current VISUMAX 800 and SMILE pro features", href: "https://www.zeiss.com/meditec/en/products/refractive-lasers/femtosecond-laser-solutions/zeiss-visumax-800.html" },
  clear: { label: "Ziemer: CLEAR centration and cyclotorsion brochure", href: "https://www.ziemergroup.com/media/download/clear_brochure_en.pdf" },
  clearSupra: { label: "Ziemer: FEMTO Z8 NEO and CLEAR Supra brochure", href: "https://www.ziemergroup.com/media/download/neo_brochure_2_en.pdf" },
  silk: { label: "Johnson & Johnson: ELITA and SILK design", href: "https://www.jnjvisionpro.com/en-eu/products/elita-femtosecond-laser/" },
  novaStudy: { label: "Keum et al., 2026: SmartSight NOVA, 84 eyes, three-month case series", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13424050/" },
  smartStudy: { label: "Yoon et al., 2024: SmartSight outcomes in 331 eyes", href: "https://pubmed.ncbi.nlm.nih.gov/38190561/" },
  guidance: { label: "ESCRS: refractive surgery recommendations and KLEx", href: "https://www.escrs.org/escrs-recommendations-for-refractive-surgery" },
};

const slugs = {
  overview: "what-is-klex-smile-smartsight-silk-clear-jaipur",
  advantages: "smartsight-nova-centrax-schwind-atos-advantages",
  comparison: "klex-platform-comparison-smartsight-nova-smile-pro-silk-clear",
  marketing: "klex-laser-eye-surgery-marketing-claims-facts",
};

const links = [
  { label: "SCHWIND ATOS at Kabra Eye Hospital", href: "/schwind-atos-smartsight-jaipur/" },
  { label: "Understand KLEx", href: `/blog/${slugs.overview}/` },
  { label: "SmartSight NOVA advantages", href: `/blog/${slugs.advantages}/` },
  { label: "Compare KLEx platforms", href: `/blog/${slugs.comparison}/` },
  { label: "Check the marketing claims", href: `/blog/${slugs.marketing}/` },
  { label: "SmartSight NOVA press coverage", href: "/nova-press-coverage/" },
];

const common = {
  publishedOn: "2026-12-02",
  updatedOn: "2026-12-02",
  eyebrow: "KLEx & SmartSight NOVA | Patient Guide",
  imageCaption: "The hospital's own SCHWIND ATOS, photographed at Kabra Eye Hospital, Jaipur.",
  disclaimer: "Sources checked on 2 December 2026. Manufacturer specifications describe design features; they do not by themselves prove better clinical outcomes. Available software, indications and treatment options must be confirmed for the individual clinic and patient.",
  cta: "Explore SmartSight on SCHWIND ATOS with Dr. Vighnesh Kabra at Kabra Eye Hospital, Sodala, Jaipur. Bring your current prescription and previous eye reports for a suitability assessment and a discussion of the appropriate treatment configuration.",
};

export const klexArticles: AeoArticle[] = [
  {
    ...common,
    slug: slugs.overview,
    title: "What Is KLEx? Understanding SMILE, SmartSight, SILK and CLEAR",
    seoTitle: "What Is KLEx? SMILE, SmartSight, SILK & CLEAR | Jaipur",
    description: "Understand the KLEx family of laser eye procedures, where SCHWIND ATOS and SmartSight NOVA fit, and what to compare before choosing glasses-removal surgery.",
    image: "/technology/schwind/kabra-atos/dsc-0088.webp",
    keywords: ["what is KLEx", "KLEx surgery Jaipur", "KLEx vs SMILE", "SmartSight NOVA Jaipur", "SCHWIND ATOS Jaipur", "SMILE SILK CLEAR difference"],
    sections: [
      {
        heading: "KLEx is the procedure family; the brand is a separate question",
        paragraphs: [
          "KLEx stands for keratorefractive lenticule extraction. A joint editorial from refractive-surgery journals proposed the term so clinicians could discuss the surgical approach without using one company's trademark as the name for the whole category.",
          "Think of three separate questions: What type of operation is planned? Which laser performs it? Which treatment software and alignment features will be used? An advertisement that answers only the brand-name question leaves out information that can matter to your decision.",
        ],
        sources: [evidence.terminology],
      },
      {
        heading: "How lenticule extraction changes vision",
        paragraphs: [
          "A femtosecond laser creates a thin lens-shaped piece of tissue within the cornea. The surgeon separates and removes this lenticule through a small opening to change the cornea's focusing power. The small-incision approaches discussed here avoid a LASIK flap, but still involve an incision and tissue removal.",
          "Eligibility needs an examination. Prescription stability, corneal shape and thickness, ocular-surface health and the planned amount of tissue removal help determine whether this approach is appropriate. An appealing technology name cannot make an unsuitable cornea suitable.",
        ],
        sources: [evidence.guidance],
      },
      {
        heading: "The main KLEx names patients encounter",
        paragraphs: ["The following map separates treatment names from their laser platforms. It identifies the major commercial families discussed in this guide; local availability and enabled options can differ."],
        table: {
          headers: ["Treatment name", "Laser platform", "How to read the name"],
          rows: [
            ["SMILE / SMILE pro", "ZEISS VisuMax / VISUMAX 800", "Check which generation and configuration is offered."],
            ["SmartSight / SmartSight NOVA", "SCHWIND ATOS", "NOVA identifies the CenTrax-enabled workflow."],
            ["CLEAR / CLEAR Supra", "Ziemer FEMTO LDV Z8 / Z8 NEO", "Ask which application and software version is installed."],
            ["SILK", "Johnson & Johnson ELITA", "A separate manufacturer's lenticule procedure."],
          ],
        },
        sources: [evidence.zeiss, evidence.nova, evidence.clear, evidence.clearSupra, evidence.silk],
      },
      {
        heading: "Where SmartSight deserves a closer look",
        paragraphs: [
          "SCHWIND describes SmartSight as a flap-free treatment for myopia and astigmatism, using pupil recognition and cyclotorsion compensation. Those are concrete features worth discussing when you compare treatment plans.",
          "For a patient considering Kabra Eye Hospital's ATOS pathway, the useful next step is to ask the surgeon how your measurements influence the proposed treatment. Ask which features will be used in your case, what alternatives were considered and why the recommendation fits your eyes.",
        ],
        sources: [evidence.smartsight],
      },
      {
        heading: "Take a comparison checklist to your consultation",
        paragraphs: [
          "Request the exact procedure and machine name in writing. Ask about the surgeon's experience, the planned optical zone, follow-up arrangements and the approach if some glasses power remains. Compare the whole care package, including tests and medicines, rather than an isolated headline price.",
          "If two centres recommend different operations, ask each to explain the reason using your scans. A useful answer connects the recommendation to a finding or priority. It should also explain what would make the surgeon advise against that operation.",
        ],
      },
    ],
    faqs: [
      { question: "Is KLEx a competitor to SmartSight?", answer: "No. KLEx is the broader surgical category. SmartSight is one branded approach within it." },
      { question: "Are SCHWIND ATOS and SmartSight NOVA the same thing?", answer: "ATOS is the laser platform. SmartSight NOVA is the CenTrax-enabled lenticule-extraction workflow on that platform." },
      { question: "Does flap-free mean incision-free?", answer: "No. These small-incision lenticule procedures avoid a LASIK flap, but the lenticule is removed through an opening in the cornea." },
    ],
    sources: [evidence.terminology, evidence.guidance, evidence.smartsight],
    relatedLinks: links.filter((link) => link.href !== `/blog/${slugs.overview}/`),
  },
  {
    ...common,
    slug: slugs.advantages,
    title: "SmartSight NOVA on SCHWIND ATOS: The Advantages Worth Asking About",
    seoTitle: "SmartSight NOVA & SCHWIND ATOS: Documented Advantages",
    description: "Explore CenTrax docking-error compensation, SmartSight's tissue-conscious design and published NOVA results, with clear limits on superiority claims.",
    image: "/technology/schwind/kabra-atos/dsc-0084.webp",
    keywords: ["SmartSight NOVA advantages", "CenTrax eye tracking", "SCHWIND ATOS benefits", "SmartSight vs SmartSight NOVA", "SmartSight astigmatism Jaipur"],
    sections: [
      {
        heading: "An upgrade with a specific job",
        paragraphs: [
          "The strongest reason to investigate SmartSight NOVA is the task its added technology addresses. According to SCHWIND, CenTrax follows pupil movement during final docking and compensates for residual docking error. This adds an alignment capability to the conventional SmartSight workflow.",
          "That is a defined technological advantage over a workflow without this capability. Calling it an advantage in alignment support is more precise than claiming every NOVA patient will achieve better vision than every patient treated elsewhere.",
        ],
        sources: [evidence.nova],
      },
      {
        heading: "What the added alignment support means for your questions",
        paragraphs: [
          "Ask the surgeon to explain how the intended treatment position is chosen and how alignment is checked before the laser fires. A useful discussion should connect the diagnostic findings, the planned position and the controls available during treatment.",
          "Patients with cylinder in their prescription can also ask how rotational alignment is handled. The aim is to understand the complete planning process, including what the surgeon checks personally. Automation supports that process; it does not replace clinical judgement.",
        ],
        sources: [evidence.novaStudy],
      },
      {
        heading: "ATOS brings a tissue-conscious lenticule design",
        paragraphs: [
          "SCHWIND states that ATOS lenticule geometry does not require a fixed minimum lenticule thickness. It also describes low pulse energy with asymmetric spot spacing. These are meaningful design attributes to discuss, particularly when evaluating tissue use and laser delivery.",
          "The appropriate comparison is a matched treatment plan. Ask whether the same prescription, optical zone and cap settings would leave different amounts of tissue. A general tissue-saving description does not establish a percentage advantage for your eye, or remove the need for corneal safety screening.",
        ],
        sources: [evidence.atos],
      },
      {
        heading: "What a 2026 NOVA study actually found",
        paragraphs: [
          "A retrospective study at one South Korean centre evaluated 84 eyes of 42 patients. At three months, 89.3% of eyes were within ±0.50 dioptres of the spherical-equivalent target, and no eye lost two or more lines of corrected distance vision. These are encouraging early results for NOVA.",
          "The study did not include a competing-platform group. Its short follow-up and observational design mean it cannot prove NOVA is superior to SMILE pro, SILK or CLEAR, or predict a particular patient's result. These are published study outcomes, not Kabra Eye Hospital's own outcome statistics.",
        ],
        sources: [evidence.novaStudy],
      },
      {
        heading: "Why consider this pathway in Jaipur?",
        paragraphs: [
          "Kabra Eye Hospital's SCHWIND ATOS gives patients a local option to discuss these features with Dr. Vighnesh Kabra. The hospital's own equipment photographs help show what is installed; the consultation should establish the treatment configuration proposed for you.",
          "Bring your questions about reading, screen work, night driving and returning to exercise. Ask what improvement is realistic, what symptoms may persist during recovery and how follow-up will be organised. A technology advantage becomes useful when it supports a plan you understand.",
        ],
      },
    ],
    faqs: [
      { question: "What does NOVA add to conventional SmartSight?", answer: "SCHWIND identifies CenTrax, including residual docking-error compensation, as the distinguishing added capability." },
      { question: "Is tissue-saving the same as safe for every thin cornea?", answer: "No. The surgeon still needs to assess corneal shape, thickness, the complete tissue budget and other risk factors before recommending surgery." },
      { question: "Does the NOVA study prove superiority over SMILE pro?", answer: "No. The cited 2026 case series had no competing-platform control group." },
    ],
    sources: [evidence.nova, evidence.atos, evidence.novaStudy],
    relatedLinks: links.filter((link) => link.href !== `/blog/${slugs.advantages}/`),
  },
  {
    ...common,
    slug: slugs.comparison,
    title: "SmartSight NOVA, SMILE pro, SILK or CLEAR: Compare the Features That Matter",
    seoTitle: "SmartSight NOVA vs SMILE pro vs SILK vs CLEAR",
    description: "Compare major KLEx platforms by alignment workflow, lenticule design and evidence. See where SmartSight NOVA stands out and which comparisons need caution.",
    image: "/technology/schwind/kabra-atos/dsc-0083.webp",
    keywords: ["SmartSight NOVA vs SMILE pro", "SmartSight vs SILK", "SmartSight vs CLEAR", "KLEx technology comparison", "SCHWIND ATOS vs VISUMAX 800"],
    sections: [
      {
        heading: "Compare the installed generation",
        paragraphs: [
          "A comparison becomes misleading when one company's newest software is compared with another company's older machine, then presented as a verdict on the entire brand. Ask for the exact platform, treatment application and enabled features at each clinic.",
          "The table below covers the major commercial KLEx families patients commonly encounter. It is a map of documented features, not a ranking of safety or visual results. Manufacturer specifications can change, and international product pages do not establish local availability.",
        ],
      },
      {
        heading: "A practical comparison of the main platforms",
        paragraphs: ["Each platform has a distinct engineering approach. These differences help frame a consultation, but none of the rows below proves that a particular patient will see better on one system."],
        table: {
          headers: ["Platform / procedure", "Documented emphasis", "Question for your surgeon"],
          rows: [
            ["SCHWIND ATOS / SmartSight NOVA", "CenTrax residual docking-error compensation; SmartSight lenticule geometry.", "How does this workflow support my treatment plan?"],
            ["ZEISS VISUMAX 800 / SMILE pro", "CentraLign, newer CentraLign auto and OcuLign alignment functions.", "Which of these options are installed and used here?"],
            ["Ziemer FEMTO LDV Z8 / CLEAR", "Centration options and cyclotorsion adjustment under suction.", "What diagnostic reference and centration approach will you use?"],
            ["Ziemer Z8 NEO / CLEAR Supra", "Updated lenticule application with centration and cyclotorsion options.", "Is this CLEAR or CLEAR Supra, and what changes in my treatment?"],
            ["Johnson & Johnson ELITA / SILK", "Biconvex lenticule design and low-energy laser delivery.", "What clinical evidence supports the benefit proposed for my eye?"],
          ],
        },
        sources: [evidence.nova, evidence.atos, evidence.zeiss, evidence.clear, evidence.clearSupra, evidence.silk],
      },
      {
        heading: "Where NOVA's positioning is strongest",
        paragraphs: [
          "SmartSight NOVA offers a specific response to residual docking error. For a comparison with a workflow lacking that feature, this is a tangible capability advantage. It gives patients a concrete reason to ask about NOVA instead of choosing only by brand recognition.",
          "The benefit you should discuss is support for the intended treatment alignment. The further claim that it produces superior vision requires suitable comparative clinical evidence. Feature presence and outcome superiority answer different questions.",
        ],
        sources: [evidence.nova],
      },
      {
        heading: "Competitors also have alignment technology",
        paragraphs: [
          "ZEISS now describes CentraLign auto moving the laser head to reduce detected centration deviations before docking, alongside OcuLign rotational alignment. Ziemer also documents centration and cyclotorsion options. A current comparison should acknowledge these capabilities.",
          "Ask when alignment is checked, what reference is used, which adjustments are automated and what the surgeon can confirm before treatment. Those questions are more informative than a simple yes-or-no box labelled eye tracking.",
        ],
        sources: [evidence.zeiss, evidence.clear],
      },
      {
        heading: "Use published results without making a false league table",
        paragraphs: [
          "The 2024 SmartSight study followed 331 eyes of 168 patients for three months. It was a retrospective outcome analysis, not a randomised comparison against all other KLEx platforms. It supports a discussion of SmartSight performance within the studied group.",
          "Do not rank clinics by percentages copied from different studies. Differences in prescription, follow-up, definitions and patient selection can change the numbers. Request evidence relevant to your prescription and ask how the surgeon handles residual power or an unexpected recovery.",
        ],
        sources: [evidence.smartStudy],
      },
    ],
    faqs: [
      { question: "Is SmartSight NOVA automatically better than every other KLEx treatment?", answer: "No. It has documented workflow strengths, but a universal outcome ranking would need stronger comparative evidence and would still not replace individual selection." },
      { question: "Does SMILE pro lack centration or cyclotorsion support?", answer: "No. ZEISS documents CentraLign and OcuLign, with newer CentraLign auto functionality. Confirm the configuration at the clinic." },
      { question: "Are CLEAR and SILK just different names for SmartSight?", answer: "No. They belong to the same broad category but use different manufacturers' platforms and treatment designs." },
    ],
    sources: [evidence.nova, evidence.zeiss, evidence.clear, evidence.clearSupra, evidence.silk, evidence.smartStudy],
    relatedLinks: links.filter((link) => link.href !== `/blog/${slugs.comparison}/`),
  },
  {
    ...common,
    slug: slugs.marketing,
    title: "KLEx Marketing Claims: What Is a Real Upgrade and What Is Just a Slogan?",
    seoTitle: "KLEx Marketing Claims: SmartSight NOVA, Speed & Safety",
    description: "Check claims about ten-second surgery, robotic lasers, zero dry eye and guaranteed vision. Learn how to judge SmartSight NOVA and competing KLEx advertising.",
    image: "/technology/schwind/kabra-atos/dsc-0086.webp",
    keywords: ["KLEx marketing gimmicks", "laser eye surgery marketing claims", "SmartSight NOVA facts", "10 second eye surgery truth", "robotic eye surgery claims"],
    sections: [
      {
        heading: "A memorable name is the start of the explanation",
        paragraphs: [
          "Words such as smart, pro, advanced and next-generation make a treatment easier to remember. They do not tell you what changed in the operation. The useful question is simple: which measurable feature sits behind the name, and what evidence supports the benefit being advertised?",
          "The scientific term KLEx helps keep this discussion grounded in the procedure category. A clinic should be able to explain the treatment without relying entirely on a trademark. That principle applies to SmartSight marketing as much as it does to competing brands.",
        ],
        sources: [evidence.terminology],
      },
      {
        heading: "Claim: the whole operation takes ten seconds",
        paragraphs: [
          "ZEISS describes lenticule creation in under ten seconds under specified conditions. That is a laser-cutting claim, not a promise that consultation, preparation, docking, tissue removal and postoperative checks all happen in ten seconds.",
          "Ask which part of treatment a timing claim measures. Short laser delivery can be a useful feature, but it should not be used as a substitute for discussing accuracy, suitability or follow-up. A stopwatch alone cannot establish which operation is best for you.",
        ],
        sources: [evidence.zeiss],
      },
      {
        heading: "Claim: robotic means the surgeon no longer matters",
        paragraphs: [
          "Ask what the word robotic describes: machine positioning, image recognition, a planning calculation or another specific step. An automated feature does not make every part of the procedure autonomous.",
          "SCHWIND's own SmartSight description includes the surgeon removing the lenticule after laser treatment. You should know who will operate, who will review your scans and who will manage your follow-up. Technology and accountable clinical care belong in the same conversation.",
        ],
        sources: [evidence.smartsight],
      },
      {
        heading: "Claim: flap-free means zero dry eye and zero risk",
        paragraphs: [
          "Avoiding a LASIK flap is a real procedural distinction. It does not eliminate dry-eye symptoms or other complications. ESCRS guidance discusses potential ocular-surface advantages for KLEx while still requiring proper selection and risk assessment.",
          "Ask for the likely benefits, the recovery burden and the important risks in the same explanation. A promise of guaranteed perfect vision or a complication-free operation should prompt a request for clearer counselling before you make a decision.",
        ],
        sources: [evidence.guidance],
      },
      {
        heading: "Claim: NOVA is only a new label",
        paragraphs: [
          "NOVA has a documented technical distinction: CenTrax-enabled docking-error compensation on ATOS. That makes it more than a name change. The credible message is that the workflow adds a specific alignment capability; its value should be explained in those terms.",
          "Equally, owning an ATOS machine is not enough information to identify the precise workflow used for an individual operation. Ask the clinic to confirm the configuration and proposed procedure. Real advantages are easiest to understand when the explanation is specific.",
        ],
        sources: [evidence.nova],
      },
      {
        heading: "Claim: one impressive study proves the best platform",
        paragraphs: [
          "A favourable result is useful evidence, but the study design determines which conclusions are justified. NOVA's 2026 case series did not compare it against another platform. It cannot, by itself, establish an across-the-board winner.",
          "Before booking, ask for a written recommendation, a complete quotation and the follow-up plan. At Kabra Eye Hospital, you can use this checklist to discuss the SCHWIND ATOS pathway with Dr. Vighnesh Kabra and understand the reasoning behind your options.",
        ],
        sources: [evidence.novaStudy],
      },
    ],
    faqs: [
      { question: "Are all KLEx brand names marketing gimmicks?", answer: "No. Branded systems can have real technical differences. Ask for the feature, its purpose and the evidence instead of accepting or dismissing the name alone." },
      { question: "Can any clinic guarantee 6/6 vision without risks?", answer: "An individual outcome cannot be guaranteed. Ask for realistic expectations, potential complications and a plan for follow-up." },
      { question: "What should an honest SmartSight NOVA claim say?", answer: "It should identify the actual enabled feature and distinguish an engineering advantage from a proven advantage in clinical outcomes." },
    ],
    sources: [evidence.terminology, evidence.nova, evidence.zeiss, evidence.smartsight, evidence.guidance, evidence.novaStudy],
    relatedLinks: links.filter((link) => link.href !== `/blog/${slugs.marketing}/`),
  },
];
