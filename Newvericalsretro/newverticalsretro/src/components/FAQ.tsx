import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
          <AccordionItem value="item-1">
            <AccordionTrigger>What is UPVC and why is it better than wood or aluminium?</AccordionTrigger>
            <AccordionContent>
              UPVC (Unplasticized Polyvinyl Chloride) is a high-performance material that is weather-resistant, termite-proof, and requires zero painting. Unlike wood, it doesn't rot or warp, and it offers better thermal insulation than standard aluminium.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>What warranty do you provide on UPVC windows?</AccordionTrigger>
            <AccordionContent>
              We provide a 20-year warranty on our uPVC profiles against discoloration and a 5-year warranty on hardware components and operations to ensure long-term peace of mind.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Do you provide installation services in Bangalore?</AccordionTrigger>
            <AccordionContent>
              Yes, we offer professional, end-to-end installation services across all of Bangalore to ensure your windows and doors are perfectly fitted for soundproofing and insulation.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>Can UPVC windows reduce my electricity bills?</AccordionTrigger>
            <AccordionContent>
              Yes, UPVC is an excellent insulator. By preventing heat from entering during summer and escaping during winter, it reduces the load on your air conditioning, leading to significantly lower electricity bills.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;