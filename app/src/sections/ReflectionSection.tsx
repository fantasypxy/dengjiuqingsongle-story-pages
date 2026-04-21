import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ReflectionSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Background transition
    ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      end: 'top 30%',
      onEnter: () => {
        gsap.to('body', {
          backgroundColor: '#FFF8E7',
          duration: 0.6,
          overwrite: true,
        });
      },
      onEnterBack: () => {
        gsap.to('body', {
          backgroundColor: '#FFF8E7',
          duration: 0.6,
          overwrite: true,
        });
      },
    });

    // Staggered entrance
    elementsRef.current.forEach((el, index) => {
      if (!el) return;
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 py-20"
      style={{ backgroundColor: '#FFF8E7' }}
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Opening quote */}
        <div ref={addToRefs} className="mb-10">
          <p className="font-bubble text-2xl md:text-3xl text-ink leading-relaxed">
            "我们总在等一个永远不会来的'以后'"
          </p>
        </div>

        {/* Divider */}
        <div ref={addToRefs} className="flex justify-center mb-10">
          <div
            className="w-16 h-px"
            style={{ backgroundColor: '#8B7355', opacity: 0.4 }}
          />
        </div>

        {/* Reflection paragraphs */}
        <div className="space-y-6 mb-12">
          <div ref={addToRefs}>
            <p className="font-body text-lg text-gray-600 font-light leading-relaxed">
              学生时代以为考上大学就是终点，求职时以为找到工作就能喘息，工地上幻想着退休后的自由，深夜里盼着孩子长大的那天，病床上还相信康复后的轻松。我们一生都在用当下的辛苦，去兑换一个永远在未来的承诺。
            </p>
          </div>

          <div ref={addToRefs}>
            <p className="font-body text-lg text-gray-600 font-light leading-relaxed">
              可当墓碑前的朋友们流着泪说"你这次终于轻松了"，我们才明白：那些被我们当作过渡阶段而忽略的日子，恰恰就是生活本身。兔子朋友的泪水，不是因为兔子走了，而是因为兔子从未真正活过。
            </p>
          </div>

          <div ref={addToRefs}>
            <p className="font-body text-lg text-gray-600 font-light leading-relaxed">
              轻松不是一个需要抵达的远方，而是一种可以选择的心态。在奋笔疾书的间隙看看窗外的阳光，在排队的焦虑中给朋友一个微笑，在深夜的沙发上抱抱身边的那个人——轻松，从来都藏在"以后"之前的每一个"现在"里。
            </p>
          </div>
        </div>

        {/* Divider */}
        <div ref={addToRefs} className="flex justify-center mb-8">
          <div
            className="w-16 h-px"
            style={{ backgroundColor: '#8B7355', opacity: 0.4 }}
          />
        </div>

        {/* Final message */}
        <div ref={addToRefs} className="mb-16">
          <p className="font-display text-xl md:text-2xl text-ink">
            不用等到以后，现在就轻松一点吧
          </p>
        </div>

        {/* Footer */}
        <div ref={addToRefs}>
          <p className="font-heading text-xs text-gray-400 tracking-wider">
            Inspired by Chiikawa · Crafted with care
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReflectionSection;
