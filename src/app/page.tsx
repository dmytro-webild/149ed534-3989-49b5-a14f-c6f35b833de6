"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { CheckCircle, DollarSign, Leaf, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="PureEnergy"
      button={{
        text: "Order Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Fresh Juice, Pure Energy"
      description="100% natural, no preservatives, made fresh daily. Elevate your daily routine with our vibrant juice blends."
      testimonials={[
        {
          name: "Sarah K.",
          handle: "@sarahjuice",
          testimonial: "The best fresh juice I have ever had! Totally worth it.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fit-young-woman-ready-training_23-2148381972.jpg",
        },
        {
          name: "Mark R.",
          handle: "@markfitness",
          testimonial: "My morning energy boost, amazing quality every single day.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-business-woman-posing_23-2149457762.jpg",
        },
        {
          name: "Emily D.",
          handle: "@emilyglow",
          testimonial: "So fresh and healthy, I love the detox options!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg",
        },
        {
          name: "David W.",
          handle: "@davidfit",
          testimonial: "Incredible taste and super fast delivery. My favorite spot.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/lateral-view-smiling-woman-drinking-orange-juice_23-2148332115.jpg",
        },
        {
          name: "Anna P.",
          handle: "@annapure",
          testimonial: "Everything is 100% natural. Absolutely fantastic service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-woman-sportswear-with-headband-smiling-confident-standing-orange-wall_141793-50007.jpg",
        },
      ]}
      buttons={[
        {
          text: "Order Now",
          href: "#contact",
        },
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-green-tangerines-with-apple-kiwi-grapes-basket-with-bottle-juice-green-wall_141793-80266.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-attractive-woman-cooking-kitchen-morning-eating-apple-smiling-happy-positive-housewife-healthy-lifestyle-listening-music-headphones-laughing-white-teeth_285396-4889.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-smiling-woman-wearing-sportswear-morning-park_93675-132882.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-offers-pepper-home-kitchen-bright-mood-veggie-offer_169016-70976.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fit-young-woman-outdoor_23-2148381970.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-skeptical-bearded-man-grimacing-displeased-dont-like-something-standing-reluctant-against_1258-111768.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Loved by 500+ happy juice lovers"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/sliced-lime-notebook-glass-bottles-with-cut-citrus_23-2148149577.jpg",
          alt: "Fruit 1",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/glass-bottles-with-natural-drinks-colored-background_169016-6289.jpg",
          alt: "Fruit 2",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/organic-gruits-smoothie_23-2148527350.jpg",
          alt: "Fruit 3",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/side-view-fresh-ripe-peaches-with-muffins-peach-jam-glass-jar-peach-juice-glass-rustic-wooden-table_141793-8435.jpg",
          alt: "Fruit 4",
        },
        {
          type: "text-icon",
          text: "100% Organic",
          icon: Leaf,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Pure Juice, Daily Ritual"
      description="We are dedicated to crafting the finest cold-pressed juices using 100% organic, locally sourced produce. No preservatives, no shortcuts, just pure nutrition."
      subdescription="Every batch is prepared with passion and health in mind, bringing you the cleanest energy to fuel your day."
      icon={Leaf}
      imageSrc="http://img.b2bpic.net/free-photo/homemade-smoothie-composition-table_23-2148037191.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Green Vitality",
          price: "$8.50",
          imageSrc: "http://img.b2bpic.net/free-photo/water-melon-smoothie-grass_501050-349.jpg",
        },
        {
          id: "p2",
          name: "Beet Detox",
          price: "$9.00",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smoothie-fruits_23-2147717589.jpg",
        },
        {
          id: "p3",
          name: "Tropical Berry",
          price: "$7.50",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-breakfast_1321-1314.jpg",
        },
        {
          id: "p4",
          name: "Citrus Burst",
          price: "$7.00",
          imageSrc: "http://img.b2bpic.net/free-photo/red-smoothie-with-ingredients_23-2147684396.jpg",
        },
        {
          id: "p5",
          name: "Ginger Zest",
          price: "$8.00",
          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-green-smoothie-drink_23-2151954287.jpg",
        },
        {
          id: "p6",
          name: "Mango Power",
          price: "$9.50",
          imageSrc: "http://img.b2bpic.net/free-photo/two-green-smoothies-with-ingredients_23-2147684368.jpg",
        },
      ]}
      title="Our Signature Juices"
      description="Explore our curated collection of nutrient-dense juices and smoothies."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: CheckCircle,
          title: "Fresh Ingredients",
          description: "100% natural produce sourced locally daily.",
        },
        {
          icon: ShieldCheck,
          title: "Hygienic Process",
          description: "Standardized clean preparation at every step.",
        },
        {
          icon: Zap,
          title: "Fast Delivery",
          description: "Straight to your door in record time.",
        },
        {
          icon: DollarSign,
          title: "Affordable Price",
          description: "Premium quality within reach.",
        },
      ]}
      title="Why Choose PureEnergy?"
      description="We put quality and freshness at the heart of everything we do."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-taking-notes-outdoors-while-using-smartphone_23-2149342442.jpg",
        },
        {
          id: "t2",
          name: "Mark",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman_1262-20882.jpg",
        },
        {
          id: "t3",
          name: "Emily",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-reunited-after-covid-pandemic_23-2149490335.jpg",
        },
        {
          id: "t4",
          name: "David",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-savors-orange-juice-bright-kitchen-vitamin-boost_169016-70224.jpg",
        },
        {
          id: "t5",
          name: "Anna",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-outdoors_23-2149037634.jpg",
        },
      ]}
      cardTitle="Loved by the community"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Are your juices really fresh?",
          content: "Yes, we squeeze every juice fresh daily without added preservatives.",
        },
        {
          id: "f2",
          title: "Do you deliver?",
          content: "We offer fast local delivery straight from our shop.",
        },
        {
          id: "f3",
          title: "Can I WhatsApp to order?",
          content: "Yes, just click the WhatsApp button on our contact page.",
        },
      ]}
      sideTitle="Common Questions"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Order Your Daily Dose"
      description="Ready for your refreshing juice? Contact us today via WhatsApp or phone to place your order."
      tag="Get in Touch"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Menu",
          items: [
            {
              label: "Juices",
              href: "#menu",
            },
            {
              label: "Detox",
              href: "#menu",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "WhatsApp",
              href: "#",
            },
          ],
        },
      ]}
      logoText="PureEnergy"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
