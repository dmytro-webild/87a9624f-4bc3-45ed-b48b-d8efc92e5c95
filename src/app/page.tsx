"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Lightbulb } from "lucide-react";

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
      imageSrc="https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=1"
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
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        { title: "동기 부족", description: "시켜야만 공부하는 우리 아이", imageSrc: "https://pixabay.com/get/g3e5740b9bb4361e5b407252e5ddf34dc98804e2a5801e3af79b857760eba945f468e2b22d1632352d184e389033de72a3560b79d93cdcadd4a52991bf1848c55_1280.jpg?_wi=1" },
        { title: "단절된 대화", description: "공부 얘기만 하면 멈추는 대화", imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=2" },
        { title: "회피 습관", description: "쉽게 미루고 자꾸 회피하는 아이", imageSrc: "https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=1" },
      ]}
      title="혹시 이런 고민을 하고 계신가요?"
      description="아이의 문제는 단순한 의지 부족이 아닐 수 있습니다."
    />
  </div>

  <div id="philosophy" data-section="philosophy">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="BRAND PHILOSOPHY"
      title="더 큰 잔소리보다, 아이의 방향을 바로 잡는 코칭"
      description="싱클레어 코칭은 아이를 억지로 바꾸려 하지 않습니다."
      subdescription="아이의 방향이 바로 서면, 속도는 스스로 붙습니다."
      imageSrc="https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=2"
      icon={Lightbulb}
    />
  </div>

  <div id="areas" data-section="areas">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        { title: "자기표현", description: "자신의 언어로 분명하게 말하는 힘", imageSrc: "https://pixabay.com/get/g6c7f5a02be404207238c4cc2a37832e73939f337afd8f41fcae6de96318b0a47624367ab0572cbd8746a032faa1a0cb53967a6b11a4f212eed4b94d283ca0bec_1280.jpg" },
        { title: "자존감", description: "작은 성공으로 스스로를 믿는 힘", imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=3" },
      ]}
      title="싱클레어 코칭이 기르는 힘"
      description="아이의 내면을 깨우는 4가지 핵심 코칭 영역입니다."
    />
  </div>

  <div id="program" data-section="program">
      <FeatureCardEight
      textboxLayout="split-description"
      useInvertedBackground={false}
      features={[
        { title: "1. 방향 발견", description: "멈춤의 지점을 정확히 진단합니다.", imageSrc: "https://pixabay.com/get/gc238d16b62e71289e1449ade464504ea07c46755681a5235db4228132581c0559179895c410e43840fbada19527dc8c9ba7d80f338fdb5398017c9209731d3bc_1280.jpg" },
        { title: "2. 자기표현", description: "스스로 생각을 말하는 연습을 합니다.", imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=4" },
      ]}
      title="아이의 변화를 만드는 4단계"
      description="방향 발견부터 실행 성장까지 체계적인 로드맵."
    />
  </div>

  <div id="value" data-section="value">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "중학생 학부모", handle: "강남구", testimonial: "아이와의 대화가 달라졌습니다.", rating: 5 },
        { id: "2", name: "고등학생 학부모", handle: "서초구", testimonial: "무기력했던 아이가 변화했습니다.", rating: 5 },
      ]}
      showRating={false}
      title="주도하는 아이로"
      description="아이의 변화 구조를 만듭니다."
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
