"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Lightbulb, Brain, Target, Compass } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "철학", id: "#philosophy" },
        { name: "코칭 영역", id: "#areas" },
        { name: "프로그램", id: "#program" },
        { name: "상담 문의", id: "#contact" },
      ]}
      brandName="싱클레어 코칭"
      button={{ text: "상담 문의하기", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "plain" }}
      title="아이의 가능성이 자기 방향을 찾는 곳"
      description="스스로 생각하고, 분명하게 말하고, 자기 삶을 주도하는 힘을 기릅니다. 초·중·고 자기주도 성장 코칭 브랜드, 싱클레어 코칭."
      kpis={[
        { value: "100%", label: "자기주도력" },
        { value: "성장", label: "방향성 중심" },
        { value: "Premium", label: "1:1 코칭" },
      ]}
      enableKpiAnimation={true}
      buttons={[{ text: "상담 문의하기", href: "#contact" }, { text: "진단 체크리스트", href: "#diagnostic" }]}
      imageSrc="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
      mediaAnimation="slide-up"
      marqueeItems={[
        { type: "text", text: "자기주도 학습 설계" },
        { type: "text", text: "심리 정서 코칭" },
        { type: "text", text: "회복탄력성 강화" },
        { type: "text", text: "학습 습관 교정" },
        { type: "text", text: "진로 방향 탐색" },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <FeatureCardTwentyFive
      animationType="blur-reveal"
      useInvertedBackground={true}
      textboxLayout="split"
      title="혹시 이런 고민을 하고 계신가요?"
      description="단순한 습관 교정을 넘어, 아이가 스스로의 삶을 설계하는 힘을 길러줍니다."
      features={[
        { title: "자기 확신 강화", description: "작은 성공을 통해 스스로를 믿는 힘을 키웁니다.", icon: Brain, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" }] },
        { title: "주도적 학습 설계", description: "학습의 주도권을 아이에게 돌려주는 맞춤 코칭.", icon: Target, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1577896851231-707d8978b77e?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" }] }
      ]}
    />
  </div>

  <div id="philosophy" data-section="philosophy">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="BRAND PHILOSOPHY"
      title="더 큰 잔소리보다, 아이의 방향을 바로 잡는 코칭"
      description="싱클레어 코칭은 아이를 억지로 바꾸려 하지 않습니다."
      subdescription="아이의 방향이 바로 서면, 속도는 스스로 붙습니다."
      imageSrc="https://images.unsplash.com/photo-1516627145667-88981657097c?auto=format&fit=crop&q=80&w=1200"
      icon={Lightbulb}
    />
  </div>

  <div id="areas" data-section="areas">
      <FeatureCardTwentyFive
      animationType="scale-rotate"
      useInvertedBackground={true}
      textboxLayout="split"
      title="싱클레어 코칭이 기르는 핵심 역량"
      description="아이의 내면을 깨우는 4가지 핵심 코칭 영역입니다."
      features={[
        { title: "성장 마인드셋", description: "실패를 배움의 과정으로 받아들이는 힘.", icon: Brain, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800" }] },
        { title: "자기 조절력", description: "스스로 감정과 학습을 통제하는 힘.", icon: Target, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1571260899304-425eee6c7e9f?auto=format&fit=crop&q=80&w=800" }] }
      ]}
    />
  </div>

  <div id="program" data-section="program">
      <FeatureCardTwentyFive
      animationType="depth-3d"
      useInvertedBackground={false}
      textboxLayout="split"
      title="아이의 변화를 만드는 4단계"
      description="방향 발견부터 실행 성장까지, 전문 코칭 로드맵을 제안합니다."
      features={[
        { title: "01. 방향 발견", description: "현재의 멈춤 지점을 진단하고 가능성을 확인합니다.", icon: Compass, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" }] },
        { title: "02. 자기표현", description: "스스로 생각하고 언어로 주도하는 연습.", icon: Brain, mediaItems: [{ imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" }, { imageSrc: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" }] }
      ]}
    />
  </div>

  <div id="value" data-section="value">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "중학생 학부모", handle: "강남구", testimonial: "아이와의 대화가 완전히 달라졌습니다. 스스로 공부를 즐기게 된 점이 가장 놀랍습니다.", rating: 5 },
        { id: "2", name: "고등학생 학부모", handle: "서초구", testimonial: "학습 코칭을 통해 목표 설정이 명확해졌고, 회복탄력성이 눈에 띄게 좋아졌습니다.", rating: 5 },
      ]}
      showRating={false}
      title="성장의 결과를 경험하세요"
      description="실제 코칭을 경험한 학부모님들의 생생한 후기입니다."
    />
  </div>

  <div id="diagnostic" data-section="diagnostic">
      <ContactSplit
      tag="DIAGNOSIS"
      title="우리 아이 자기주도성 진단"
      description="상태를 확인해보세요."
      background={{ variant: "gradient-bars" }}
      useInvertedBackground={false}
      buttonText="진단하기"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      tag="CONTACT"
      title="지금 시작하세요"
      description="아이의 방향을 바로 잡는 코칭입니다."
      background={{ variant: "plain" }}
      useInvertedBackground={true}
      buttonText="문의하기"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="싱클레어 코칭"
      leftLink={{ text: "개인정보처리방침" }}
      rightLink={{ text: "© 2024 Sinclair Coaching" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
