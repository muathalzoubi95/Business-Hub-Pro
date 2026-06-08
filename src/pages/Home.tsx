import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Building2,
  Scale,
  Calculator,
  Palette,
  Plane,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Globe2,
  Star,
  Quote,
  Check,
  ArrowUpRight,
  Globe,
  Landmark,
  FileCheck2,
  Receipt,
  CreditCard,
  MapPin,
  Building,
  Briefcase
} from "lucide-react";
import { 
  SiStripe, 
  SiSquare, 
  SiPaypal, 
  SiWise, 
  SiPayoneer, 
  SiApplepay, 
  SiGooglepay 
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const NumberTicker = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);
  
  return <span>{count}{suffix}</span>;
};

export default function Home() {
  const openWhatsApp = () => {
    window.open("https://wa.me/966500000000", "_blank");
  };

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="w-full bg-background overflow-hidden selection:bg-secondary/30 selection:text-primary">
      {/* 1. Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-primary">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent z-10 opacity-80" />
          <img 
            src="/images/hero-bg-premium.png" 
            alt="Business Center Dubai" 
            className="w-full h-full object-cover object-center md:object-top animate-ken-burns"
          />
        </motion.div>
        
        {/* Floating Badges */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden xl:flex absolute top-1/3 left-10 z-20 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl items-center gap-4 shadow-2xl animate-float"
        >
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-white/70 text-sm">شركات مؤسسة</p>
            <p className="text-white font-bold text-xl">+2,500</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="hidden xl:flex absolute bottom-1/3 right-10 z-20 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl items-center gap-4 shadow-2xl animate-float"
          style={{ animationDelay: '2s' }}
        >
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xl">
            <Star className="w-6 h-6 fill-secondary text-secondary" />
          </div>
          <div>
            <p className="text-white/70 text-sm">تقييم العملاء</p>
            <p className="text-white font-bold text-xl">4.9/5</p>
          </div>
        </motion.div>
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-20 mt-10 md:mt-0">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-5 py-2 md:py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white mb-6 md:mb-8 shadow-[0_0_30px_rgba(0,0,0,0.2)]">
                <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-secondary"></span>
                </span>
                <span className="text-xs sm:text-sm font-medium tracking-wide">الخيار الأول لكبار المستثمرين في الشرق الأوسط</span>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-6 leading-[1.2] md:leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block font-serif text-secondary font-normal text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-2">تأسيس فاخر</span>
              انطلق بأعمالك<br/>
              نحو <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-secondary to-white">العالمية</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-white/70 mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed font-medium px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              نحن لا نؤسس الشركات فقط، نحن نبني إمبراطوريات. نوفر لك البنية التحتية القانونية والمالية المتكاملة لتنطلق بثقة، أمان، ومكانة تليق بحجم طموحاتك.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center items-center px-4"
            >
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-secondary text-primary hover:bg-white hover:text-primary text-base md:text-lg px-8 md:px-10 h-14 md:h-16 rounded-xl font-bold shadow-[0_0_40px_rgba(212,175,55,0.2)] hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-all duration-500 hover:-translate-y-1"
                onClick={openWhatsApp}
                data-testid="button-hero-whatsapp"
              >
                احجز استشارتك الخاصة
                <ArrowLeft className="w-5 h-5 mr-2 md:mr-3 transition-transform group-hover:-translate-x-1" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10 hover:border-white/30 text-base md:text-lg px-8 md:px-10 h-14 md:h-16 rounded-xl font-medium backdrop-blur-sm transition-all duration-500"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                اكتشف باقاتنا
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:gap-3 text-white/40"
          animate={{ y: [0, 15, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">التمرير لأسفل</span>
          <div className="w-[1px] h-10 md:h-16 bg-gradient-to-b from-secondary via-secondary/50 to-transparent" />
        </motion.div>
      </section>

      {/* 2. Trusted By Strip */}
      <section className="py-8 md:py-10 bg-primary border-b border-white/10 relative z-30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <p className="text-center text-white/40 text-xs md:text-sm font-bold tracking-widest mb-6 md:mb-8 uppercase">موثوقون من قبل كبرى المؤسسات</p>
          <div className="flex overflow-x-auto pb-4 md:pb-0 md:flex-wrap justify-start md:justify-center items-center gap-8 md:gap-12 lg:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700 no-scrollbar snap-x">
            {["وزارة التجارة", "منشآت", "هيئة الزكاة", "غرفة الرياض", "وزارة الاستثمار"].map((logo, i) => (
              <div key={i} className="text-lg md:text-xl lg:text-2xl font-black font-serif text-white tracking-tighter shrink-0 snap-center">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="py-12 md:py-20 bg-background relative z-30 -mt-6 md:-mt-10 mx-4 md:mx-auto max-w-7xl rounded-2xl md:rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-border/50 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12 px-4 md:px-8 lg:px-16">
          {[
            { label: "عميل راضٍ", value: 5000, suffix: "+", icon: Star },
            { label: "شركة مؤسسة", value: 2500, suffix: "+", icon: Building2 },
            { label: "سنوات خبرة", value: 15, suffix: "+", icon: Clock },
            { label: "خدمة متكاملة", value: 30, suffix: "+", icon: ShieldCheck }
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="text-center group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 mx-auto bg-primary/5 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-500 transform group-hover:-translate-y-2">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary mb-1 md:mb-2 font-serif flex justify-center items-center gap-1">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-bold tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW SECTION 1: International LLC */}
      <section id="international" className="py-16 md:py-24 lg:py-32 bg-muted/20 relative border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
            <div className="inline-flex gap-4 items-center justify-center mb-6">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
                <Globe className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-sm">USA</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
                <Landmark className="w-5 h-5 text-red-600" />
                <span className="font-bold text-sm">UK</span>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-6 leading-tight">
              تأسيس شركتك <span className="font-serif text-secondary font-normal">الأمريكية والبريطانية</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground font-medium">
              LLC معتمدة دولياً مع سجل تجاري وملف ضريبي كامل
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Building2, title: "شركة أمريكية أو بريطانية", desc: "تأسيس LLC في أمريكا أو LTD في بريطانيا مسجلة رسمياً." },
              { icon: FileCheck2, title: "سجل تجاري معتمد", desc: "سجل تجاري رسمي وشهادات التأسيس المعتمدة دولياً." },
              { icon: Receipt, title: "ملف ضريبي كامل", desc: "استخراج الأرقام الضريبية (EIN / Tax ID / VAT)." },
              { icon: Briefcase, title: "عنوان أعمال مرموق", desc: "عنوان تجاري رسمي في أمريكا أو بريطانيا." },
              { icon: Landmark, title: "حساب بنكي تجاري", desc: "حسابات بنكية دولية تدعم كافة العمليات التجارية." },
              { icon: Globe, title: "اعتماد عالمي", desc: "الشركة معتمدة للعمل في كافة دول العالم." },
              { icon: ShieldCheck, title: "امتثال وتقارير", desc: "خدمة سنوية للتقارير والامتثال الضريبي." },
              { icon: Scale, title: "حماية قانونية", desc: "حماية للأصول ومصداقية دولية مع الموردين." },
            ].map((block, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-border hover:border-secondary hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-4">
                  <block.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg mb-2">{block.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{block.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-primary text-white p-8 md:p-10 rounded-3xl relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-6 relative z-10">لماذا شركتك الدولية؟</h3>
            <ul className="space-y-4 relative z-10">
              {[
                "دخول الأسواق العالمية بسهولة.",
                "فتح حسابات بوابات الدفع مثل Stripe وPayPal بسلاسة.",
                "حماية قانونية متقدمة لأصولك الخاصة.",
                "مصداقية دولية موثوقة أمام العملاء والموردين."
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                  <span className="text-lg text-white/90">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Payment Gateways */}
      <section id="payment-gateways" className="py-16 md:py-24 lg:py-32 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">حلول الدفع المتقدمة</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-6 leading-tight">
              تأسيس بوابات <span className="font-serif text-secondary font-normal">الدفع العالمية</span>
            </h3>
            <p className="text-lg md:text-xl text-muted-foreground">
              اقبل المدفوعات من أي مكان في العالم بثقة وأمان
            </p>
          </div>

          {/* Gateways Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 mb-16">
            {[
              { icon: SiStripe, name: "Stripe", desc: "الرائدة في بوابات الدفع", color: "#635BFF" },
              { icon: SiPaypal, name: "PayPal", desc: "حلول دفع عالمية", color: "#00457C" },
              { icon: SiSquare, name: "Square", desc: "مدفوعات نقاط البيع", color: "#000000" },
              { icon: CreditCard, name: "2Checkout", desc: "تغطية دولية واسعة", color: "#000000" },
              { icon: SiWise, name: "Wise", desc: "تحويلات بأقل التكاليف", color: "#9FE870", iconColor: "#000000" },
              { icon: SiPayoneer, name: "Payoneer", desc: "استلام الأموال دولياً", color: "#FF4800" },
              { icon: CreditCard, name: "Authorize.net", desc: "مدفوعات بطاقات الائتمان", color: "#004B8C" },
              { icon: CreditCard, name: "Skrill", desc: "محافظ إلكترونية سريعة", color: "#820036" },
              { icon: SiApplepay, name: "Apple Pay", desc: "مدفوعات أجهزة آبل", color: "#000000" },
              { icon: SiGooglepay, name: "Google Pay", desc: "مدفوعات أجهزة أندرويد", color: "#4285F4" },
            ].map((gateway, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-muted/30 border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-border/80 transition-all duration-300 group"
              >
                <div 
                  className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-4 shadow-sm group-hover:-translate-y-1 transition-transform"
                  style={{ color: gateway.iconColor || gateway.color }}
                >
                  <gateway.icon className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-primary mb-1">{gateway.name}</h4>
                <p className="text-xs text-muted-foreground">{gateway.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              "فتح حسابات تجارية معتمدة",
              "ربط البوابة بمتجرك أو موقعك",
              "دعم العملات المتعددة",
              "تسوية سريعة وآمنة للمدفوعات"
            ].map((highlight, i) => (
              <div key={i} className="flex items-center gap-4 bg-primary/5 p-4 rounded-xl border border-primary/10">
                <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                <span className="font-bold text-primary">{highlight}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-secondary text-primary hover:bg-primary hover:text-secondary text-lg md:text-xl px-10 h-16 rounded-xl font-bold shadow-xl transition-all duration-300"
              onClick={openWhatsApp}
              data-testid="button-gateways-cta"
            >
              احجز استشارتك الآن
              <ArrowLeft className="w-5 h-5 mr-3" />
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Services Section (Premium Blocks) */}
      <section id="services" className="py-16 md:py-24 lg:py-32 bg-muted/30 relative border-t border-border/50">
        <div className="absolute inset-0 bg-noise pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">خدمات النخبة</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-6 md:mb-8 leading-tight">
              منظومة أعمال <span className="font-serif text-secondary font-normal">متكاملة</span>
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
              تجاوزنا مفهوم تخليص المعاملات لنقدم لك هندسة متكاملة لشركتك. خدمات مصممة بدقة لتلبية تطلعات رواد الأعمال وكبار المستثمرين.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Featured Large Service */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:col-span-2 bg-primary text-white p-8 md:p-10 lg:p-12 rounded-2xl md:rounded-3xl relative overflow-hidden group border border-primary-foreground/10"
            >
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="absolute -right-20 -top-20 w-48 h-48 md:w-64 md:h-64 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors duration-700"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-secondary backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <Globe className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 font-serif text-white">تأسيس الشركات الأمريكية والبريطانية</h4>
                  <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-xl">
                    باقة النخبة لتأسيس الكيانات الدولية. من إصدار السجلات التجارية، الأرقام الضريبية، فتح الحسابات البنكية العالمية وتفعيل بوابات الدفع الإلكتروني كـ Stripe و PayPal.
                  </p>
                  <Button variant="link" className="text-secondary p-0 h-auto font-bold text-base md:text-lg group-hover:text-white transition-colors" onClick={() => document.getElementById('international')?.scrollIntoView({ behavior: 'smooth' })}>
                    اكتشف التفاصيل <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Normal Services */}
            {[
              { icon: Scale, title: "الاستشارات القانونية", desc: "حماية قانونية متكاملة لضمان استدامة أعمالك وعقودك التجارية." },
              { icon: Calculator, title: "الإدارة المالية والضريبية", desc: "هندسة مالية دقيقة وامتثال ضريبي يضمن لك راحة البال." },
              { icon: Plane, title: "خدمات كبار المستثمرين", desc: "إصدار الإقامات المميزة وتأشيرات المستثمرين بكل سرية وسرعة." },
              { icon: Palette, title: "بناء الهوية المؤسسية", desc: "تصميم هويات بصرية تعكس فخامة ومكانة شركتك في السوق." },
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-border/60 hover:border-secondary/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-secondary group-hover:h-full transition-all duration-500"></div>
                <div className="w-12 h-12 md:w-14 md:h-14 bg-muted rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-primary group-hover:bg-secondary/10 group-hover:text-secondary transition-colors duration-500">
                  <service.icon className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4 font-serif">{service.title}</h4>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us (Cinematic with Boardroom image) */}
      <section id="why-us" className="py-16 md:py-24 lg:py-32 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="/images/about-premium.png" alt="Luxury Boardroom" className="w-full h-full object-cover grayscale" />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-secondary text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-3 md:mb-4">معايير لا تقبل المساومة</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 md:mb-10 leading-tight">
                لأننا نفهم قيمة <span className="font-serif text-secondary font-normal">وقتك</span>
              </h3>
              
              <div className="space-y-6 md:space-y-10">
                {[
                  { title: "شبكة علاقات استراتيجية", desc: "نمتلك خطوط اتصال مباشرة لتسريع الإجراءات وتجاوز البيروقراطية بأمان تام." },
                  { title: "سرية تامة", desc: "نتعامل مع بيانات كبار المستثمرين بأعلى درجات الخصوصية والتشفير." },
                  { title: "دقة استشارية", desc: "لا نعتمد على قوالب جاهزة. كل استشارة تبنى خصيصاً لتناسب هيكل شركتك." },
                ].map((feature, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-4 md:gap-6 group"
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:border-secondary transition-all duration-500">
                      <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7 text-secondary group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 font-serif">{feature.title}</h4>
                      <p className="text-white/60 leading-relaxed text-sm md:text-lg">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full mt-10 lg:mt-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/20 shadow-2xl p-1.5 md:p-2 bg-white/5 backdrop-blur-sm"
              >
                <div className="rounded-xl md:rounded-2xl overflow-hidden relative">
                  <img 
                    src="/images/about-premium.png" 
                    alt="شراكة وثقة" 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-90"></div>
                  <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
                    <Quote className="w-8 h-8 md:w-12 md:h-12 text-secondary mb-4 md:mb-6 opacity-50" />
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 font-serif leading-snug">"نحن لا نبيع خدمات ورقية، نحن نمنحك المفتاح الموثوق لعالم الأعمال."</p>
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="h-px w-8 md:w-10 bg-secondary"></div>
                      <p className="text-secondary text-sm md:text-base font-bold tracking-wide">الإدارة التنفيذية</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Process Section (Timeline) */}
      <section id="process" className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">آلية العمل</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-4 md:mb-6">رحلة تأسيس <span className="font-serif text-secondary font-normal">سلسة</span></h3>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Timeline Line (Horizontal on md+, Vertical on mobile) */}
            <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-border z-0"></div>
            <div className="md:hidden absolute top-0 bottom-0 right-10 w-0.5 bg-border z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              {[
                { num: "01", title: "الاستشارة والتخطيط", desc: "تحليل هيكلي دقيق لاختيار الكيان القانوني الأمثل." },
                { num: "02", title: "تجهيز الملفات", desc: "صياغة عقود التأسيس واستيفاء متطلبات التراخيص." },
                { num: "03", title: "التنفيذ الحكومي", desc: "تمثيلك قانونياً لإنهاء الإجراءات بسرعة فائقة." },
                { num: "04", title: "التسليم والانطلاق", desc: "استلام السجلات وبدء ممارسة نشاطك التجاري." }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative group flex md:flex-col items-center md:items-center gap-6 md:gap-0"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 bg-white border-2 border-border text-primary rounded-full flex items-center justify-center text-xl md:text-2xl font-black md:mb-8 shadow-xl group-hover:border-secondary group-hover:bg-secondary group-hover:text-primary transition-all duration-500 font-serif z-10 relative">
                    {step.num}
                  </div>
                  <div className="text-right md:text-center">
                    <h4 className="text-xl md:text-2xl font-bold text-primary mb-2 md:mb-4 font-serif">{step.title}</h4>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing Packages Section */}
      <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">باقات الاستثمار</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-4 md:mb-6">اختر خطة <span className="font-serif text-secondary font-normal">نجاحك</span></h3>
            <p className="text-base md:text-xl text-muted-foreground">باقات شفافة، شاملة، ومصممة لتناسب حجم مشروعك.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Basic */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 flex flex-col"
            >
              <h4 className="text-xl md:text-2xl font-bold text-primary mb-2 font-serif">الباقة الأساسية</h4>
              <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8">مثالية للشركات الناشئة ورواد الأعمال.</p>
              <div className="mb-6 md:mb-8">
                <span className="text-3xl md:text-4xl font-black text-primary">تواصل معنا</span>
              </div>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
                {["إصدار السجل التجاري", "التسجيل في الغرفة التجارية", "فتح ملف في وزارة العمل", "تأسيس عقد الشركة القياسي"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-secondary shrink-0" />
                    <span className="text-sm md:text-base text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-primary/5 text-primary hover:bg-primary hover:text-white rounded-xl h-12 md:h-14 font-bold text-base md:text-lg transition-colors mt-auto">
                طلب الباقة
              </Button>
            </motion.div>

            {/* Pro - Highlighted */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-primary text-white p-8 md:p-10 rounded-2xl md:rounded-3xl border border-primary relative lg:-translate-y-4 shadow-xl md:shadow-2xl flex flex-col mt-4 lg:mt-0"
            >
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-secondary text-primary px-4 md:px-6 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-bold tracking-wide whitespace-nowrap">
                الأكثر طلباً
              </div>
              <h4 className="text-xl md:text-2xl font-bold mb-2 font-serif">الباقة الاحترافية</h4>
              <p className="text-sm md:text-base text-white/70 mb-6 md:mb-8">للشركات المتوسطة التي تبحث عن الانطلاق السريع.</p>
              <div className="mb-6 md:mb-8">
                <span className="text-3xl md:text-4xl font-black text-white">تواصل معنا</span>
              </div>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
                {["كافة مميزات الباقة الأساسية", "صياغة عقود تأسيس مخصصة", "التراخيص البلدية والدفاع المدني", "فتح حساب بنكي للشركة", "تصميم هوية بصرية أساسية"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-secondary shrink-0" />
                    <span className="text-sm md:text-base text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-secondary text-primary hover:bg-white hover:text-primary rounded-xl h-12 md:h-14 font-bold text-base md:text-lg transition-colors shadow-lg mt-auto">
                طلب الباقة
              </Button>
            </motion.div>

            {/* Enterprise */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 flex flex-col"
            >
              <h4 className="text-xl md:text-2xl font-bold text-primary mb-2 font-serif">باقة المؤسسات</h4>
              <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8">حلول شاملة للشركات الكبرى والمستثمر الأجنبي.</p>
              <div className="mb-6 md:mb-8">
                <span className="text-3xl md:text-4xl font-black text-primary">تواصل معنا</span>
              </div>
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
                {["كافة مميزات الباقة الاحترافية", "استخراج التراخيص النوعية (هيئة الدواء، الغذاء، الخ)", "تأشيرات المستثمر والإقامات المميزة", "استشارات قانونية ومالية لمدة 6 أشهر", "إعداد الهيكل التنظيمي للشركة"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-foreground/80 leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-primary/5 text-primary hover:bg-primary hover:text-white rounded-xl h-12 md:h-14 font-bold text-base md:text-lg transition-colors mt-auto">
                طلب الباقة
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section (Prestige Showcase) */}
      <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">آراء النخبة</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary mb-4 md:mb-6">ثقة تبني <span className="font-serif text-secondary font-normal">شراكات</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                text: "احترافية لا مثيل لها. أنهوا كافة التراخيص الاستثمارية المعقدة لشركتنا الإقليمية في وقت قياسي. الشفافية والوضوح في التعامل جعلتهم شريكنا الأول.",
                name: "عبدالرحمن الماجد",
                role: "الرئيس التنفيذي، مجموعة الماجد القابضة",
                image: "/images/testimonial-3.png"
              },
              {
                text: "تجربة تأسيس سلسة جداً. من الصعب إيجاد مكتب يجمع بين الفهم القانوني العميق وسرعة الإنجاز العملي. أنصح بهم بشدة لأي مستثمر يطمح لدخول السوق.",
                name: "نورة السليمان",
                role: "مؤسس، وكالة آفاق للتسويق الرقمي",
                image: "/images/testimonial-2.png"
              },
              {
                text: "كمستثمر أجنبي، كنت أخشى تعقيدات الإجراءات. فريق 'أسّس' ذلل كافة العقبات وقدم لي استشارات قانونية ومالية وفرت علي الكثير من الجهد والمال.",
                name: "طارق الياسين",
                role: "شريك مؤسس، شركة الحلول الذكية",
                image: "/images/testimonial-1.png",
                className: "md:col-span-2 lg:col-span-1"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-muted/40 p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border/60 relative group hover:bg-white hover:shadow-2xl transition-all duration-500 ${testimonial.className || ''}`}
              >
                <Quote className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 md:w-16 md:h-16 text-secondary/20 group-hover:text-secondary/30 transition-colors duration-500" />
                <div className="flex gap-1 mb-6 md:mb-8 text-secondary relative z-10">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 md:w-5 md:h-5 fill-current" />)}
                </div>
                <p className="text-lg md:text-xl text-primary mb-8 md:mb-10 leading-relaxed font-serif relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 md:gap-5 border-t border-border pt-6 md:pt-8 relative z-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-secondary/50 shrink-0">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary text-base md:text-lg">{testimonial.name}</h5>
                    <p className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-background border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-xs md:text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-3 md:mb-4">الأسئلة الشائعة</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary mb-4 md:mb-6">كل ما تود <span className="font-serif text-secondary font-normal">معرفته</span></h3>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "ما هي المدة الزمنية المستغرقة لتأسيس شركة جديدة؟", a: "تختلف المدة باختلاف نوع الشركة والنشاط، لكن للشركات ذات المسؤولية المحدودة (ذ.م.م) والأنشطة التجارية العادية، نستطيع إنهاء كافة إجراءات التأسيس وإصدار السجل التجاري خلال 3 إلى 5 أيام عمل بفضل علاقاتنا وخبرتنا في التعامل مع الجهات الحكومية." },
              { q: "هل أحتاج إلى التواجد شخصياً لإتمام الإجراءات؟", a: "في معظم الحالات، لا. بمجرد توكيلنا رسمياً (وكالة شرعية أو إلكترونية)، نقوم بالنيابة عنك في كافة الجهات الحكومية لإنهاء جميع التراخيص والإجراءات دون الحاجة لتعطيل أعمالك أو حضورك الشخصي." },
              { q: "ما هي المتطلبات لتأسيس شركة لمستثمر أجنبي (غير خليجي)؟", a: "يتطلب الاستثمار الأجنبي استخراج ترخيص من وزارة الاستثمار أولاً، ويشترط تقديم دراسة جدوى مبسطة وقوائم مالية للشركة الأم (إن وجدت). نحن نقدم خدمة شاملة تبدأ من تقديم الطلب لوزارة الاستثمار، استخراج الترخيص، وحتى تأسيس الشركة بالكامل وفتح الحساب البنكي." },
              { q: "هل تشمل باقاتكم الرسوم الحكومية؟", a: "باقاتنا تشمل أتعاب مكتبنا للاستشارات والتنفيذ. الرسوم الحكومية (مثل رسوم السجل التجاري، الغرفة التجارية، التراخيص البلدية) تُدفع مباشرة للجهات المعنية بموجب فواتير سداد رسمية، ونحن نزودك بتفاصيلها بشفافية تامة قبل البدء بأي خطوة." },
              { q: "هل تقدمون خدمات ما بعد التأسيس؟", a: "بالتأكيد. تأسيس الشركة هو البداية فقط. نحن نقدم عقود استشارات قانونية ومالية سنوية، خدمات المحاسبة ومسك الدفاتر، التسجيل في ضريبة القيمة المضافة، وتجديد التراخيص لضمان استمرار أعمالك بامتثال قانوني تام." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-border rounded-xl md:rounded-2xl px-4 md:px-6 py-2 overflow-hidden shadow-sm">
                <AccordionTrigger className="text-base md:text-lg font-bold text-primary hover:no-underline hover:text-secondary text-right font-serif leading-snug">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed pb-4 pt-2">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 10. Book a Consultation CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        {/* Abstract Background shapes */}
        <div className="absolute -top-32 -right-32 w-64 md:w-96 h-64 md:h-96 bg-secondary/30 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px]"></div>
        <div className="absolute -bottom-32 -left-32 w-64 md:w-96 h-64 md:h-96 bg-blue-500/20 rounded-full mix-blend-screen filter blur-[80px] md:blur-[100px]"></div>
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-16 lg:p-24 rounded-3xl lg:rounded-[3rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-secondary/10 to-transparent pointer-events-none"></div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 md:mb-8 font-serif leading-tight">
              جاهز لكتابة فصل جديد في <span className="text-secondary">نجاحك؟</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
              تواصل مع كبار مستشارينا الآن في جلسة تقييم مجانية لتحديد خارطة الطريق الأمثل لمشروعك القادم.
            </p>
            
            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-secondary text-primary hover:bg-white text-lg md:text-2xl px-8 md:px-12 lg:px-16 h-16 md:h-20 lg:h-24 rounded-xl md:rounded-2xl font-black shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_60px_rgba(212,175,55,0.6)] hover:-translate-y-2 transition-all duration-500 group"
              onClick={openWhatsApp}
              data-testid="button-cta-bottom"
            >
              <Globe2 className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 ml-3 md:ml-4 group-hover:rotate-12 transition-transform duration-500" />
              احجز استشارتك الخاصة الآن
            </Button>
            
            <div className="mt-8 md:mt-10 flex flex-col md:flex-row items-center justify-center gap-2 text-white/50 text-xs md:text-sm px-4">
              <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
              <span className="text-center">نضمن لك سرية تامة وتجاوباً خلال 15 دقيقة في أوقات العمل الرسمية.</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}