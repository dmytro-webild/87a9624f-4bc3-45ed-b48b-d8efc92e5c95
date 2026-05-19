"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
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
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="large"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "철학",
          id: "#philosophy",
        },
        {
          name: "코칭 영역",
          id: "#areas",
        },
        {
          name: "프로그램",
          id: "#program",
        },
        {
          name: "상담 문의",
          id: "#contact",
        },
      ]}
      brandName="싱클레어 코칭"
      button={{
        text: "상담 문의하기",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="아이의 가능성이 자기 방향을 찾는 곳"
      description="스스로 생각하고, 분명하게 말하고, 자기 삶을 주도하는 힘을 기릅니다. 초·중·고 자기주도 성장 코칭 브랜드, 싱클레어 코칭."
      kpis={[
        {
          value: "100%",
          label: "자기주도력",
        },
        {
          value: "성장",
          label: "방향성 중심",
        },
        {
          value: "Premium",
          label: "1:1 코칭",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "상담 문의하기",
          href: "#contact",
        },
        {
          text: "진단 체크리스트",
          href: "#diagnostic",
        },
      ]}
      imageSrc="https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://pixabay.com/get/g0609ce102634a26671ff23c0ab22f8758930e69948732b2bc9411ea179a3e4721fe615da71f71493062c910114b0794f_1280.jpg",
          alt: "코칭 상담 전문가 1",
        },
        {
          src: "https://pixabay.com/get/gdebb4c8b53086ddf9af032c133af8e8a668a51908ef8585ec1dbfb0c199528c4c577db6caeeea5d4bd1afaed46db0f49aa991c91ecf24df19cb1340da5ca779c_1280.jpg",
          alt: "코칭 상담 전문가 2",
        },
        {
          src: "https://pixabay.com/get/g934a4ec3e6a9d5afabde28bd45b2f2a3b0f3db3cbca1576751de43a168ba5d37ec66b3c6658abdb8d13d7909eb0a3a06cc2b2c0d1a00a2600ea90a7ca66ada07_1280.jpg",
          alt: "코칭 상담 전문가 3",
        },
        {
          src: "https://pixabay.com/get/g6a045a745006539b4e6b58f0ec4204c695cacf930c49e07f9afe7446b2ca59ccc5c56a2d280091f33426d9c020e464e9b886fb658b6f020cd6545c407c0362a0_1280.jpg",
          alt: "코칭 상담 전문가 4",
        },
        {
          src: "https://pixabay.com/get/gaade871e8723aca3e61b568018a3147255f8b859a4c8462f8ca77ee3b8f3f92a8221ea31128b5615f8e9980ffb434f221a1e37e118e353f41d4c429dd39d6aca_1280.jpg",
          alt: "코칭 상담 전문가 5",
        },
      ]}
      avatarText="수백 명의 아이들이 변화를 경험했습니다"
      marqueeItems={[
        {
          type: "text",
          text: "자기주도 학습 설계",
        },
        {
          type: "text",
          text: "심리 정서 코칭",
        },
        {
          type: "text",
          text: "회복탄력성 강화",
        },
        {
          type: "text",
          text: "학습 습관 교정",
        },
        {
          type: "text",
          text: "진로 방향 탐색",
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "동기 부족",
          description: "시켜야만 공부하는 우리 아이",
          imageSrc: "https://pixabay.com/get/g3e5740b9bb4361e5b407252e5ddf34dc98804e2a5801e3af79b857760eba945f468e2b22d1632352d184e389033de72a3560b79d93cdcadd4a52991bf1848c55_1280.jpg?_wi=1",
          imageAlt: "checklist student assessment professional",
        },
        {
          title: "단절된 대화",
          description: "공부 얘기만 하면 멈추는 대화",
          imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=2",
          imageAlt: "checklist student assessment professional",
        },
        {
          title: "회피 습관",
          description: "쉽게 미루고 자꾸 회피하는 아이",
          imageSrc: "https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=1",
          imageAlt: "checklist student assessment professional",
        },
        {
          title: "표현의 어려움",
          description: "자기 생각을 말하지 못하는 아이",
          imageSrc: "https://pixabay.com/get/g0609ce102634a26671ff23c0ab22f8758930e69948732b2bc9411ea179a3e4721fe615da71f71493062c910114b0794f_1280.jpg?_wi=1",
          imageAlt: "checklist student assessment professional",
        },
        {
          title: "낮은 회복탄력성",
          description: "실패하면 쉽게 무너지는 아이",
          imageSrc: "https://pixabay.com/get/gdebb4c8b53086ddf9af032c133af8e8a668a51908ef8585ec1dbfb0c199528c4c577db6caeeea5d4bd1afaed46db0f49aa991c91ecf24df19cb1340da5ca779c_1280.jpg",
          imageAlt: "checklist student assessment professional",
        },
        {
          title: "잔소리 반발",
          description: "부모의 말을 잔소리로만 받아들이는 아이",
          imageSrc: "https://pixabay.com/get/g934a4ec3e6a9d5afabde28bd45b2f2a3b0f3db3cbca1576751de43a168ba5d37ec66b3c6658abdb8d13d7909eb0a3a06cc2b2c0d1a00a2600ea90a7ca66ada07_1280.jpg",
          imageAlt: "checklist student assessment professional",
        },
      ]}
      title="혹시 이런 고민을 하고 계신가요?"
      description="아이의 문제는 단순한 의지 부족이 아닐 수 있습니다. 미룸, 회피, 침묵 뒤에는 방향의 부재가 숨어 있습니다."
    />
  </div>

  <div id="philosophy" data-section="philosophy">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="BRAND PHILOSOPHY"
      title="더 큰 잔소리보다, 아이의 방향을 바로 잡는 코칭"
      description="싱클레어 코칭은 아이를 억지로 바꾸려 하지 않습니다. 먼저 아이가 어디서 막혀 있는지 확인하고, 자기 생각을 말로 꺼내고, 작은 계획을 세우는 실제적 경험을 만듭니다."
      subdescription="아이의 방향이 바로 서면, 속도는 스스로 붙습니다."
      imageSrc="https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=2"
      mediaAnimation="slide-up"
      icon={Lightbulb}
    />
  </div>

  <div id="areas" data-section="areas">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "자기표현",
          description: "자신의 언어로 분명하게 말하는 힘",
          imageSrc: "https://pixabay.com/get/g6c7f5a02be404207238c4cc2a37832e73939f337afd8f41fcae6de96318b0a47624367ab0572cbd8746a032faa1a0cb53967a6b11a4f212eed4b94d283ca0bec_1280.jpg",
          imageAlt: "place setting, dinner, table setting, blue transfer ware, blue dishes, yellow roses, vintage, vintage china, vintage dishes, anniversary, setting, place, plate, table, silverware, dining, white, fork, restaurant, knife, banquet, formal, lunch, cutlery, elegant, meal, dine, utensil, napkin, glass, service, dish, food, silver, eat, flatware, party, reception, wedding, celebration, fine, porcelain, china, spoon, tableware, easter, spring, summer, happy mothers day, kitchen, dishware, traditional, lovely, feminine, beautiful, nature, crystal, candles, eastercollection",
        },
        {
          title: "자존감",
          description: "작은 성공으로 스스로를 믿는 힘",
          imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=3",
          imageAlt: "place setting, dinner, table setting, blue transfer ware, blue dishes, yellow roses, vintage, vintage china, vintage dishes, anniversary, setting, place, plate, table, silverware, dining, white, fork, restaurant, knife, banquet, formal, lunch, cutlery, elegant, meal, dine, utensil, napkin, glass, service, dish, food, silver, eat, flatware, party, reception, wedding, celebration, fine, porcelain, china, spoon, tableware, easter, spring, summer, happy mothers day, kitchen, dishware, traditional, lovely, feminine, beautiful, nature, crystal, candles, eastercollection",
        },
        {
          title: "자기주도학습",
          description: "스스로 목표를 세우고 실행하는 힘",
          imageSrc: "https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=3",
          imageAlt: "place setting, dinner, table setting, blue transfer ware, blue dishes, yellow roses, vintage, vintage china, vintage dishes, anniversary, setting, place, plate, table, silverware, dining, white, fork, restaurant, knife, banquet, formal, lunch, cutlery, elegant, meal, dine, utensil, napkin, glass, service, dish, food, silver, eat, flatware, party, reception, wedding, celebration, fine, porcelain, china, spoon, tableware, easter, spring, summer, happy mothers day, kitchen, dishware, traditional, lovely, feminine, beautiful, nature, crystal, candles, eastercollection",
        },
        {
          title: "부모와의 대화",
          description: "부딪히기보다 소통하는 상태 설명 능력",
          imageSrc: "https://pixabay.com/get/g3e5740b9bb4361e5b407252e5ddf34dc98804e2a5801e3af79b857760eba945f468e2b22d1632352d184e389033de72a3560b79d93cdcadd4a52991bf1848c55_1280.jpg?_wi=2",
          imageAlt: "place setting, dinner, table setting, blue transfer ware, blue dishes, yellow roses, vintage, vintage china, vintage dishes, anniversary, setting, place, plate, table, silverware, dining, white, fork, restaurant, knife, banquet, formal, lunch, cutlery, elegant, meal, dine, utensil, napkin, glass, service, dish, food, silver, eat, flatware, party, reception, wedding, celebration, fine, porcelain, china, spoon, tableware, easter, spring, summer, happy mothers day, kitchen, dishware, traditional, lovely, feminine, beautiful, nature, crystal, candles, eastercollection",
        },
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
        {
          title: "1. 방향 발견",
          description: "멈춤의 지점을 정확히 진단합니다.",
          imageSrc: "https://pixabay.com/get/gc238d16b62e71289e1449ade464504ea07c46755681a5235db4228132581c0559179895c410e43840fbada19527dc8c9ba7d80f338fdb5398017c9209731d3bc_1280.jpg",
          imageAlt: "studio, microphone, mic, recording, session, orchestra, cable, music",
        },
        {
          title: "2. 자기표현",
          description: "스스로 생각을 말하는 연습을 합니다.",
          imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=4",
          imageAlt: "studio, microphone, mic, recording, session, orchestra, cable, music",
        },
        {
          title: "3. 계획 훈련",
          description: "큰 목표를 작게 쪼개는 루틴 훈련.",
          imageSrc: "https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=4",
          imageAlt: "studio, microphone, mic, recording, session, orchestra, cable, music",
        },
        {
          title: "4. 실행과 성장",
          description: "작은 성공의 경험을 축적합니다.",
          imageSrc: "https://pixabay.com/get/g3e5740b9bb4361e5b407252e5ddf34dc98804e2a5801e3af79b857760eba945f468e2b22d1632352d184e389033de72a3560b79d93cdcadd4a52991bf1848c55_1280.jpg?_wi=3",
          imageAlt: "studio, microphone, mic, recording, session, orchestra, cable, music",
        },
      ]}
      title="아이의 변화를 만드는 4단계"
      description="방향 발견부터 실행 성장까지, 체계적인 로드맵을 제공합니다."
    />
  </div>

  <div id="value" data-section="value">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "중학생 학부모",
          handle: "강남구",
          testimonial: "아이와의 대화가 정말 달라졌습니다. 잔소리 없이 스스로 계획하는 모습이 감동적입니다.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/gb59e62aba5c32c709ddffdd871de185c36fbe5e8eb1d8c7023b278b949ad99c8ccfced4392ef873d43248fd80bb7f917cd590e60929987f12610e41d914e552a_1280.jpg",
          imageAlt: "woman, gym, exercise, workout, training, caucasian woman, elderly woman, man, coach, coaching, trainer, athletic, strength, fit, muscle, fitness, body, gym, gym, gym, gym, gym, elderly woman, coach, coach, coach, coaching, coaching, coaching, trainer, trainer",
        },
        {
          id: "2",
          name: "고등학생 학부모",
          handle: "서초구",
          testimonial: "무기력했던 아이가 자신의 언어로 자기 생각을 말하기 시작했습니다.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g608b4096160bc614d9643630b3295e3a605db99298efeef52e0e43e63dfd879c26d24aeaacbcd1a65e08de4f9598ba158389b329df02208f7e47c0dd000c8fd9_1280.jpg?_wi=5",
          imageAlt: "woman, gym, exercise, workout, training, caucasian woman, elderly woman, man, coach, coaching, trainer, athletic, strength, fit, muscle, fitness, body, gym, gym, gym, gym, gym, elderly woman, coach, coach, coach, coaching, coaching, coaching, trainer, trainer",
        },
        {
          id: "3",
          name: "초등학생 학부모",
          handle: "분당구",
          testimonial: "학원보다 코칭을 먼저 선택한 것이 최고의 결정이었습니다.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g40b06a9c6c7f3a5386981fc4f31c9853b6dc4cf8289cbb9a4405130ad6e8c962a87c917ffcbc1ffb70eb723c354689c967512828cbad51392b43773c0a744f7e_1280.jpg?_wi=5",
          imageAlt: "woman, gym, exercise, workout, training, caucasian woman, elderly woman, man, coach, coaching, trainer, athletic, strength, fit, muscle, fitness, body, gym, gym, gym, gym, gym, elderly woman, coach, coach, coach, coaching, coaching, coaching, trainer, trainer",
        },
        {
          id: "4",
          name: "고등학생 학부모",
          handle: "송파구",
          testimonial: "실패를 두려워하던 아이가 이제 스스로 작은 계획부터 실행합니다.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g3e5740b9bb4361e5b407252e5ddf34dc98804e2a5801e3af79b857760eba945f468e2b22d1632352d184e389033de72a3560b79d93cdcadd4a52991bf1848c55_1280.jpg?_wi=4",
          imageAlt: "woman, gym, exercise, workout, training, caucasian woman, elderly woman, man, coach, coaching, trainer, athletic, strength, fit, muscle, fitness, body, gym, gym, gym, gym, gym, elderly woman, coach, coach, coach, coaching, coaching, coaching, trainer, trainer",
        },
        {
          id: "5",
          name: "중학생 학부모",
          handle: "목동",
          testimonial: "아이 내면의 잠재력을 믿게 되었습니다. 코칭의 힘을 느낍니다.",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g0609ce102634a26671ff23c0ab22f8758930e69948732b2bc9411ea179a3e4721fe615da71f71493062c910114b0794f_1280.jpg?_wi=2",
          imageAlt: "woman, gym, exercise, workout, training, caucasian woman, elderly woman, man, coach, coaching, trainer, athletic, strength, fit, muscle, fitness, body, gym, gym, gym, gym, gym, elderly woman, coach, coach, coach, coaching, coaching, coaching, trainer, trainer",
        },
      ]}
      showRating={false}
      title="말 잘 듣는 아이보다, 자기 삶을 주도하는 아이로"
      description="싱클레어 코칭은 아이가 대화하고, 계획하고, 움직이는 그 변화의 구조를 만듭니다."
    />
  </div>

  <div id="diagnostic" data-section="diagnostic">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="우리 아이 자기주도성 진단"
      description="체크리스트를 통해 우리 아이의 대화, 표현, 학습, 자존감 상태를 확인해보세요."
      buttonText="체크리스트 받아보기"
      tag="DIAGNOSIS"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      title="어릴 때의 작은 미룸은, 나중엔 큰 회피가 될 수 있습니다"
      description="지금 필요한 건 더 큰 잔소리가 아니라, 아이의 방향을 바로 잡는 코칭입니다."
      buttonText="첫 상담 문의하기"
      tag="CONTACT"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="싱클레어 코칭"
      columns={[
        {
          title: "브랜드 소개",
          items: [
            {
              label: "철학",
              href: "#philosophy",
            },
            {
              label: "코칭 영역",
              href: "#areas",
            },
            {
              label: "프로그램",
              href: "#program",
            },
          ],
        },
        {
          title: "상담 문의",
          items: [
            {
              label: "첫 상담 문의",
              href: "#contact",
            },
            {
              label: "진단 체크리스트",
              href: "#diagnostic",
            },
            {
              label: "010-5166-5182",
              href: "tel:01051665182",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Sinclair Coaching. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
