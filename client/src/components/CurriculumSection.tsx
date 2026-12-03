import { Card, CardContent } from "@/components/ui/card";
import { MobileScrollReveal } from "@/components/MobileScrollReveal";
import { SectionHeadingReveal } from "@/components/SectionHeadingReveal";
import { Clock, Check } from "lucide-react";
import { programModuleCount, programModules } from "@/data/program-modules";

export default function CurriculumSection() {
  return (
    <section
      id="curriculum"
      className="md:py-24 bg-background pt-[86px] pb-[86px]"
    >
      <div className="container mx-auto px-4">
        <SectionHeadingReveal className="text-center mb-8 md:mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold md:mb-4"
            data-testid="text-curriculum-heading"
          >
            Course Curriculum
          </h2>
          <p className="hidden md:block text-muted-foreground max-w-2xl mx-auto">
            A comprehensive {programModuleCount}-module program designed to take you from
            blockchain beginner to confident crypto user in just 8 weeks.
          </p>
        </SectionHeadingReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {programModules.map((module, index) => (
            <MobileScrollReveal key={index + 1} delay={index * 0.06}>
              <Card
                className="bg-card/50 border border-border/50 hover-elevate transition-all duration-300 h-full"
                data-testid={`card-module-${index + 1}`}
              >
                <CardContent className="p-4 md:px-6 md:py-4">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground font-bold text-sm md:text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="hidden md:flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold">{module.title}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full shrink-0">
                          <Clock className="h-3 w-3" />
                          <span>{module.duration}</span>
                        </div>
                      </div>
                      <div className="md:hidden mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-sm">
                            {module.title}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                            <Clock className="h-3 w-3" />
                            <span>{module.duration}</span>
                          </div>
                        </div>
                      </div>
                      <ul className="hidden md:block text-sm text-muted-foreground space-y-1">
                        {module.topics.map((bullet, bulletIndex) => (
                          <li key={bulletIndex} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="md:hidden space-y-1">
                        {module.topics.map((bullet, bulletIndex) => (
                          <li
                            key={bulletIndex}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Check
                              className="h-3 w-3 text-muted-foreground/60 shrink-0 mt-0.5"
                              strokeWidth={2}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MobileScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
