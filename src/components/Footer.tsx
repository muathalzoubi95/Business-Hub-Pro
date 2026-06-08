import React from "react";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 md:pt-24 pb-8 relative overflow-hidden">
      {/* Decorative subtle pattern */}
      <div className="absolute inset-0 bg-pattern opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-secondary text-primary flex items-center justify-center font-bold text-xl md:text-2xl shadow-xl shadow-secondary/20">
                <span className="font-serif">أ</span>
              </div>
              <span className="font-bold text-2xl md:text-3xl tracking-tight text-white">
                أسّس<span className="text-secondary font-serif text-3xl md:text-4xl leading-none -ml-1">.</span>
              </span>
            </div>
            <p className="text-primary-foreground/70 mb-6 md:mb-8 leading-relaxed text-base md:text-lg max-w-sm">
              شريكك الموثوق لتأسيس وإطلاق أعمالك في العالم العربي. نقدم حلولاً متكاملة ترتقي لأعلى المعايير العالمية لنضمن لك بداية قوية، آمنة، وناجحة.
            </p>
            <div className="flex items-center gap-3 md:gap-4">
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-300">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-300">
                <Twitter className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-300">
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-secondary transition-all duration-300">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">
              روابط سريعة
            </h4>
            <ul className="space-y-3 md:space-y-4">
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">عن الشركة</a></li>
              <li><a href="#services" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">خدماتنا</a></li>
              <li><a href="#process" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">آلية العمل</a></li>
              <li><a href="#pricing" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">الباقات</a></li>
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">المدونة</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">
              خدماتنا الرئيسية
            </h4>
            <ul className="space-y-3 md:space-y-4">
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">تأسيس الشركات</a></li>
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">الاستشارات القانونية</a></li>
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">التراخيص الحكومية</a></li>
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">الحلول المحاسبية والضريبية</a></li>
              <li><a href="#" className="text-sm md:text-base text-primary-foreground/70 hover:text-secondary hover:translate-x-1 inline-block transition-all">بوابات الدفع الإلكتروني</a></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h4 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">
              النشرة البريدية
            </h4>
            <p className="text-primary-foreground/70 mb-4 text-xs md:text-sm leading-relaxed">
              اشترك في نشرتنا البريدية ليصلك كل جديد عن قوانين الاستثمار وفرص الأعمال.
            </p>
            <div className="flex gap-2 mb-6 md:mb-8">
              <input 
                type="email" 
                placeholder="البريد الإلكتروني" 
                className="bg-white/5 border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-white placeholder:text-white/30 focus:outline-none focus:border-secondary w-full"
              />
              <Button size="icon" className="bg-secondary text-primary hover:bg-secondary/90 rounded-xl h-10 w-10 md:h-[50px] md:w-[50px] shrink-0">
                <Send className="w-4 h-4 md:w-5 md:h-5 rtl:-scale-x-100" />
              </Button>
            </div>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-center gap-3">
                <div className="text-secondary shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-primary-foreground/80 text-xs md:text-sm">برج الأعمال، المركز المالي، الرياض</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-secondary shrink-0">
                  <Phone className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-primary-foreground/80 text-xs md:text-sm" dir="ltr">+966 50 000 0000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-primary-foreground/50 text-center md:text-right">
          <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} أسّس لخدمات الأعمال.</p>
          <div className="flex items-center justify-center gap-4 md:gap-8">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
