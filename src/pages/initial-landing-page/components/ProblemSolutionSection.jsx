import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from '../../../components/AppIcon';

gsap?.registerPlugin(ScrollTrigger);

const ProblemSolutionSection = () => {
  const sectionRef = useRef(null);
  const problemsRef = useRef([]);
  const solutionsRef = useRef([]);
  const centerLineRef = useRef(null);

  useEffect(() => {
    const problems = problemsRef?.current;
    const solutions = solutionsRef?.current;

    // Animate center line
    gsap?.fromTo(centerLineRef?.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef?.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate problems from left
    problems?.forEach((problem, index) => {
      if (problem) {
        gsap?.fromTo(problem,
          { opacity: 0, x: -100 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: problem,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    // Animate solutions from right
    solutions?.forEach((solution, index) => {
      if (solution) {
        gsap?.fromTo(solution,
          { opacity: 0, x: 100 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: solution,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });
  }, []);

  const addToProblemRefs = (el) => {
    if (el && !problemsRef?.current?.includes(el)) {
      problemsRef?.current?.push(el);
    }
  };

  const addToSolutionRefs = (el) => {
    if (el && !solutionsRef?.current?.includes(el)) {
      solutionsRef?.current?.push(el);
    }
  };

  const problemsData = [
    {
      icon: "Terminal",
      title: "Complex CLI Commands",
      description: "Setting up subnets requires deep technical knowledge of command-line interfaces and blockchain infrastructure."
    },
    {
      icon: "AlertTriangle",
      title: "Configuration Errors",
      description: "Manual configuration files are prone to syntax errors and misconfigurations that can break deployments."
    },
    {
      icon: "Clock",
      title: "Time-Consuming Setup",
      description: "Traditional subnet deployment can take hours or days of troubleshooting and configuration."
    },
    {
      icon: "Users",
      title: "High Technical Barrier",
      description: "Only experienced blockchain developers can create and manage subnet infrastructure effectively."
    }
  ];

  const solutionsData = [
    {
      icon: "MousePointer",
      title: "Visual Drag & Drop",
      description: "Intuitive interface lets you build subnet architecture by simply dragging and connecting components."
    },
    {
      icon: "Shield",
      title: "Validated Configurations",
      description: "Built-in validation ensures your subnet configuration is correct before deployment."
    },
    {
      icon: "Zap",
      title: "Instant Deployment",
      description: "Deploy to testnet in minutes with one-click deployment and automated infrastructure setup."
    },
    {
      icon: "Smile",
      title: "No-Code Solution",
      description: "Anyone can create professional-grade subnets without writing a single line of code."
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            From Complex to
            <span className="block text-transparent bg-gradient-to-r from-error to-success bg-clip-text">
              Simple
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We've eliminated the technical barriers that prevent innovation in blockchain infrastructure
          </p>
        </div>

        {/* Problems vs Solutions */}
        <div className="relative">
          {/* Center Divider Line */}
          <div 
            ref={centerLineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-error via-warning to-success transform -translate-x-1/2 origin-top"
          ></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Problems Column */}
            <div className="space-y-8">
              <div className="text-center lg:text-right mb-8">
                <h3 className="text-2xl font-bold text-error mb-2">The Problems</h3>
                <p className="text-muted-foreground">Traditional subnet creation challenges</p>
              </div>
              
              {problemsData?.map((problem, index) => (
                <div
                  key={index}
                  ref={addToProblemRefs}
                  className="glassmorphic p-6 rounded-xl border border-error/20 hover:border-error/40 transition-all duration-300 lg:ml-auto lg:max-w-md"
                >
                  <div className="flex items-start space-x-4 lg:flex-row-reverse lg:space-x-reverse lg:text-right">
                    <div className="w-12 h-12 bg-error/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={problem?.icon} size={20} className="text-error" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {problem?.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {problem?.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Solutions Column */}
            <div className="space-y-8">
              <div className="text-center lg:text-left mb-8">
                <h3 className="text-2xl font-bold text-success mb-2">Our Solutions</h3>
                <p className="text-muted-foreground">How Subnet Studio solves them</p>
              </div>
              
              {solutionsData?.map((solution, index) => (
                <div
                  key={index}
                  ref={addToSolutionRefs}
                  className="glassmorphic p-6 rounded-xl border border-success/20 hover:border-success/40 transition-all duration-300 lg:mr-auto lg:max-w-md"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={solution?.icon} size={20} className="text-success" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {solution?.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {solution?.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;