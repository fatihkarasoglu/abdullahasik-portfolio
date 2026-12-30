import type { Metadata } from "next";
import type { Locale } from "@/app/i18n/config";
import type { Plan } from "@/app/lib/site";

export const SITE_URL = "https://www.abdullahasik.com";

export type ServiceId = "adana-pt" | "online-coaching";

export type ServiceFaqItem = {
  q: string;
  a: string;
};

export type ServiceStep = {
  number: string;
  title: string;
  desc: string;
};

export type ServiceHighlight = {
  title: string;
  desc: string;
};

export type ServiceContent = {
  id: ServiceId;
  planId: Plan["id"];
  slug: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  backHomeLabel: string;
  metaTitle: string;
  metaDescription: string;
  serviceSchemaName: string;
  serviceType: string;
  areaServed: "adana" | "worldwide";
  badge: string;
  h1A: string;
  h1B: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  modelTitle: string;
  modelSubtitle: string;
  modelCards: ServiceHighlight[];
  audienceTitle: string;
  audienceSubtitle: string;
  audienceItems: string[];
  processTitle: string;
  processSubtitle: string;
  processSteps: ServiceStep[];
  approachTitle: string;
  approachSubtitle: string;
  approachBody: string;
  credentialsTitle: string;
  credentials: { label: string; value: string }[];
  techniquesTitle: string;
  techniques: string[];
  packageSectionTitle: string;
  packageSectionSubtitle: string;
  packagePrimaryCta: string;
  packageSecondaryCta: string;
  faqTitleA: string;
  faqTitleB: string;
  faqSubtitle: string;
  faqItems: ServiceFaqItem[];
  ctaBoxTitle: string;
  ctaBoxDesc: string;
  ctaWhatsapp: string;
  ctaContact: string;
  otherServiceLabel: string;
  otherServiceTitle: string;
  otherServiceHref: string;
};

const servicePaths: Record<ServiceId, Record<Locale, string>> = {
  "adana-pt": {
    tr: "/tr/adana-personal-trainer",
    en: "/en/adana-personal-trainer",
  },
  "online-coaching": {
    tr: "/tr/online-fitness-koclugu",
    en: "/en/online-fitness-coaching",
  },
};

export function getServiceHref(serviceId: ServiceId, locale: Locale): string {
  return servicePaths[serviceId][locale];
}

export function getServiceUrl(serviceId: ServiceId, locale: Locale): string {
  return `${SITE_URL}${servicePaths[serviceId][locale]}`;
}

export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const normalized = pathname.endsWith("/") && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;

  if (
    normalized === "/tr/online-fitness-koclugu" ||
    normalized === "/en/online-fitness-coaching"
  ) {
    return servicePaths["online-coaching"][targetLocale];
  }

  if (
    normalized === "/tr/adana-personal-trainer" ||
    normalized === "/en/adana-personal-trainer"
  ) {
    return servicePaths["adana-pt"][targetLocale];
  }

  if (normalized === "/tr/privacy" || normalized === "/en/privacy") {
    return `/${targetLocale}/privacy`;
  }

  const parts = normalized.split("/");
  parts[1] = targetLocale;
  return parts.join("/") || `/${targetLocale}`;
}

export const servicesData: Record<ServiceId, Record<Locale, ServiceContent>> = {
  "adana-pt": {
    tr: {
      id: "adana-pt",
      planId: "lesson",
      slug: "adana-personal-trainer",
      breadcrumbHome: "Ana Sayfa",
      breadcrumbCurrent: "Adana Personal Trainer",
      backHomeLabel: "Ana sayfaya dön",
      metaTitle: "Adana Personal Trainer — Yüz Yüze Birebir PT",
      metaDescription:
        "Adana MACFit Optimum AVM'de Abdullah Aşık ile yüz yüze personal training. Kişiye özel antrenman programı, aylık performans ölçümü ve sürdürülebilir sonuçlar.",
      serviceSchemaName: "Adana Yüz Yüze Personal Training",
      serviceType: "Personal Training",
      areaServed: "adana",
      badge: "ADANA MACFIT OPTIMUM AVM • YÜZ YÜZE PT",
      h1A: "Adana Personal Trainer",
      h1B: "Yüz Yüze Birebir Koçluk.",
      intro:
        "2021 yılından bu yana Adana MACFit (Mars Athletic) bünyesinde, anatomine, postürüne ve yaşam tempona özel planlanan birebir personal training dersleriyle hedeflerine güvenli ve kalıcı şekilde ulaş.",
      primaryCta: "WhatsApp'tan Bilgi Al",
      secondaryCta: "İletişim Formuna Git",
      modelTitle: "Yüz Yüze Personal Training Nasıl İşler?",
      modelSubtitle:
        "Ezbere programlar yerine her seansı hedef ve form kalitesine göre yönetilen birebir çalışma modeli.",
      modelCards: [
        {
          title: "Adana MACFit'te Birebir Seans",
          desc: "Optimum AVM MACFit bünyesinde her antrenmanda birebir teknik gözetim, doğru hareket mekaniği ve güvenli yüklenme.",
        },
        {
          title: "Aylık Performans Ölçümü",
          desc: "Düzenli ölçüm ve gelişim değerlendirmesi ile programın somut verilere göre güncellenmesi.",
        },
        {
          title: "Sürekli Destek ve Motivasyon",
          desc: "Sadece ders saatinde değil, disiplinli alışkanlıklar oluşturman için süreç boyunca rehberlik.",
        },
      ],
      audienceTitle: "Adana'da Yüz Yüze Personal Training Kimler İçin Uygun?",
      audienceSubtitle:
        "Başlangıç seviyesinden düzenli spor yapanlara kadar net hedefi olan herkes için yapılandırılır.",
      audienceItems: [
        "Daha önce hiç spor yapmamış ve sakatlanma riskini en aza indirerek doğru temelle başlamak isteyenler",
        "Sağlıklı kilo verme veya kontrollü kilo alma hedefiyle net bir yol haritası arayanlar",
        "Kuvvet ve hipertrofi gelişimini bilimsel antrenman planlamasıyla hızlandırmak isteyenler",
        "Postür analizi ve düzeltici egzersizlerle hareket kalitesini artırmak isteyenler",
        "Birebir takip ve yüksek disiplinle istikrarını korumak isteyen Adana'daki danışanlar",
      ],
      processTitle: "4 Adımda Birebir Antrenman Süreci",
      processSubtitle:
        "İlk değerlendirmeden kalıcı alışkanlığa kadar şeffaf ve ölçülebilir ilerleme.",
      processSteps: [
        {
          number: "01",
          title: "Ön Görüşme & Hedef Belirleme",
          desc: "Yaş, vücut tipi, egzersiz geçmişi, günlük yaşam temposu ve varsa sağlık durumun dikkate alınarak hedeflerin netleştirilir.",
        },
        {
          number: "02",
          title: "Postür & Fiziksel Değerlendirme",
          desc: "Mevcut fiziksel aktivite düzeyin ve postür yapın incelenerek sana özel güvenli başlangıç seviyesi belirlenir.",
        },
        {
          number: "03",
          title: "Kişiye Özel Plan & Birebir Uygulama",
          desc: "Adana MACFit'te birebir seanslarda teknik düzeltme, doğru yoğunluk ve kontrollü ilerleme ile uygulanır.",
        },
        {
          number: "04",
          title: "Aylık Ölçüm & Program Güncelleme",
          desc: "Aylık performans ölçümü ve gelişim değerlendirmesiyle antrenman planın yeni seviyene göre revize edilir.",
        },
      ],
      approachTitle: "Bilimsel Yaklaşım ve Uluslararası Sertifikasyon",
      approachSubtitle:
        "2018'de başlayan Spor Yöneticiliği akademik temeli ve 2019'dan bu yana aktif saha deneyimi.",
      approachBody:
        "Kariyerim boyunca geçici değişimler yerine bilimsel temellere dayalı, sürdürülebilir antrenman sistemlerini benimsedim. EREPS ve NASM gibi uluslararası kurumların standartlarını Adana'daki birebir seanslara taşıyarak hem fiziksel hem mental açıdan güçlü bir rutin kurmana rehberlik ediyorum.",
      credentialsTitle: "Uzmanlık Eğitimlerim",
      credentials: [
        {
          label: "EREPS (Avrupa Egzersiz Profesyonelleri Sicili)",
          value: "EQF Seviye 4",
        },
        {
          label: "NASM (Ulusal Spor Hekimliği Akademisi)",
          value: "CPT",
        },
        {
          label: "MAC Akademi",
          value: "Eğitim",
        },
      ],
      techniquesTitle: "Uygulanan Antrenman Alanları",
      techniques: [
        "Kilo Kontrolü (Kilo Alma – Kilo Verme)",
        "Kuvvet ve Hipertrofi Antrenmanı",
        "Postür Analizi ve Düzeltici Egzersiz Planlaması",
        "Kardiyovasküler Antrenman Planlaması",
      ],
      packageSectionTitle: "Birebir Ders Paketi Özeti",
      packageSectionSubtitle:
        "Esnek ders adetleriyle ihtiyacına uygun birebir antrenman planını seç.",
      packagePrimaryCta: "WhatsApp'tan Ders Planla",
      packageSecondaryCta: "Tüm Paketleri Gör",
      faqTitleA: "Adana Personal Training",
      faqTitleB: "Sıkça Sorulan Sorular",
      faqSubtitle:
        "Adana'da yüz yüze birebir ders süreci hakkında en çok merak edilenler.",
      faqItems: [
        {
          q: "Adana'da yüz yüze personal training dersleri nerede yapılıyor?",
          a: "Yüz yüze birebir personal training dersleri, 2021 yılından bu yana görev yaptığım Adana MACFit Optimum AVM (Mars Athletic) bünyesinde gerçekleştirilmektedir.",
        },
        {
          q: "Daha önce hiç spor yapmadım, birebir PT ile başlayabilir miyim?",
          a: "Kesinlikle uygun, hatta çoğu zaman daha da gerekli. Egzersiz adaptasyon sürecini sağlıklı geçirebilmek, sakatlanma riskini en aza indirmek ve temel kuvveti doğru inşa etmek için birebir rehberlik büyük avantaj sağlar.",
        },
        {
          q: "Haftada kaç gün antrenman yapmam gerekecek?",
          a: "Antrenman sıklığı hedeflerine, mevcut fiziksel durumuna, günlük yaşam tempona ve egzersiz geçmişine göre belirlenir. İlk değerlendirme sonrasında sürdürülebilir rutini birlikte planlıyoruz.",
        },
        {
          q: "Birebir ders paketleri nasıl fiyatlandırılıyor?",
          a: "Birebir dersler tekli veya çoklu paketler halinde sunulur: 1 Ders 1.500 ₺, 8 Ders 10.400 ₺, 12 Ders 14.400 ₺ ve 24 Ders 28.800 ₺ seçenekleri mevcuttur.",
        },
        {
          q: "Yüz yüze derslerde beslenme programı da veriliyor mu?",
          a: "Detaylı ve kişiye özel diyet planları lisanslı diyetisyenlerin uzmanlık alanındadır. Antrenör olarak sağlıklı beslenme konusunda doğru yönlendirmeler yapıyor, beslenme alışkanlıklarını takip ediyor ve pratik tavsiyeler sunuyorum.",
        },
      ],
      ctaBoxTitle: "Adana'da Birebir Antrenmana Başlamaya Hazır mısın?",
      ctaBoxDesc:
        "Hedefini, uygun günlerini ve mevcut durumunu paylaş; senin için en doğru başlangıç planını birlikte oluşturalım.",
      ctaWhatsapp: "WhatsApp'tan Yaz",
      ctaContact: "İletişim Formunu Doldur",
      otherServiceLabel: "Uzaktan takip mi arıyorsun?",
      otherServiceTitle: "Online Fitness Koçluğu sayfasını incele",
      otherServiceHref: "/tr/online-fitness-koclugu",
    },
    en: {
      id: "adana-pt",
      planId: "lesson",
      slug: "adana-personal-trainer",
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Adana Personal Trainer",
      backHomeLabel: "Back to home",
      metaTitle: "Adana Personal Trainer — 1-on-1 In-Person Coaching",
      metaDescription:
        "In-person 1-on-1 personal training with Abdullah Aşık at Adana MACFit Optimum AVM. Personalized training plans, monthly progress tracking, and lasting results.",
      serviceSchemaName: "In-Person Personal Training in Adana",
      serviceType: "Personal Training",
      areaServed: "adana",
      badge: "ADANA MACFIT OPTIMUM AVM • IN-PERSON PT",
      h1A: "Adana Personal Trainer",
      h1B: "1-on-1 In-Person Coaching.",
      intro:
        "Since 2021, I have been delivering face-to-face personal training at Adana MACFit (Mars Athletic) with individualized programs tailored to your anatomy, posture, and daily routine.",
      primaryCta: "Message on WhatsApp",
      secondaryCta: "Go to Contact Form",
      modelTitle: "How In-Person Personal Training Works",
      modelSubtitle:
        "A structured 1-on-1 coaching model built around proper execution, measurable progress, and sustainable habits.",
      modelCards: [
        {
          title: "1-on-1 Sessions at Adana MACFit",
          desc: "Direct technical supervision, safe loading, and real-time form adjustments during every session at MACFit Optimum AVM.",
        },
        {
          title: "Monthly Progress Tracking",
          desc: "Regular assessments and development reviews so your training plan evolves based on real performance data.",
        },
        {
          title: "Continuous Support & Motivation",
          desc: "Consistent guidance focused on building lasting training discipline both inside and outside the gym.",
        },
      ],
      audienceTitle: "Who Is In-Person Training in Adana For?",
      audienceSubtitle:
        "Designed for beginners and experienced lifters alike who want clear direction and accountability.",
      audienceItems: [
        "Complete beginners looking to build foundational strength safely while minimizing injury risk",
        "Individuals pursuing healthy weight loss or controlled weight gain with a clear roadmap",
        "Lifters aiming to accelerate strength and hypertrophy through science-based programming",
        "Clients seeking posture analysis and corrective exercise planning for better movement quality",
        "Adana residents who want 1-on-1 accountability and structured hands-on coaching",
      ],
      processTitle: "4-Step In-Person Coaching Process",
      processSubtitle:
        "A clear, measurable path from initial assessment to sustainable long-term progress.",
      processSteps: [
        {
          number: "01",
          title: "Consultation & Goal Mapping",
          desc: "We align on your goals while reviewing your age, body type, activity level, lifestyle, and any health considerations.",
        },
        {
          number: "02",
          title: "Posture & Movement Assessment",
          desc: "Your current physical capacity and posture are evaluated to establish a safe and effective starting point.",
        },
        {
          number: "03",
          title: "Custom Plan & 1-on-1 Sessions",
          desc: "We execute your personalized training plan together at Adana MACFit with hands-on cueing and controlled progression.",
        },
        {
          number: "04",
          title: "Monthly Review & Adaptation",
          desc: "Monthly progress measurements and development assessments keep your training aligned with your evolving capacity.",
        },
      ],
      approachTitle: "Science-Based Approach & International Credentials",
      approachSubtitle:
        "Academic foundation in Sports Management since 2018 and active personal training practice since 2019.",
      approachBody:
        "Rather than relying on temporary quick fixes or cookie-cutter routines, I build permanent, evidence-based training systems backed by EREPS and NASM standards to help clients grow stronger physically and mentally.",
      credentialsTitle: "Specialized Certifications",
      credentials: [
        {
          label: "EREPS (European Register of Exercise Professionals)",
          value: "EQF Level 4",
        },
        {
          label: "NASM (National Academy of Sports Medicine)",
          value: "CPT",
        },
        {
          label: "MAC Academy",
          value: "Training",
        },
      ],
      techniquesTitle: "Core Training Methods",
      techniques: [
        "Weight Management (Weight Loss & Gain)",
        "Strength and Hypertrophy Training",
        "Posture Analysis and Corrective Exercise Planning",
        "Cardiovascular Training Planning",
      ],
      packageSectionTitle: "1-on-1 Lesson Package Overview",
      packageSectionSubtitle:
        "Choose the session volume that fits your schedule and training commitment.",
      packagePrimaryCta: "Schedule via WhatsApp",
      packageSecondaryCta: "View All Plans",
      faqTitleA: "Adana Personal Training",
      faqTitleB: "FAQ",
      faqSubtitle:
        "Answers to the most common questions about 1-on-1 sessions in Adana.",
      faqItems: [
        {
          q: "Where do face-to-face personal training sessions take place in Adana?",
          a: "In-person 1-on-1 sessions take place at Adana MACFit Optimum AVM (Mars Athletic), where I have been coaching since 2021.",
        },
        {
          q: "I have never trained before—is 1-on-1 personal training right for me?",
          a: "Yes, and it is often even more beneficial. Professional guidance helps beginners adapt safely, minimize injury risk, and build foundational strength with proper technique from day one.",
        },
        {
          q: "How many days per week will I need to train?",
          a: "Training frequency depends on your goals, current fitness level, daily schedule, and exercise background. We determine a sustainable schedule together during onboarding.",
        },
        {
          q: "How are 1-on-1 personal training packages priced?",
          a: "Sessions are available individually or in multi-session packs: 1 lesson ₺1,500, 8 lessons ₺10,400, 12 lessons ₺14,400, and 24 lessons ₺28,800.",
        },
        {
          q: "Are nutrition plans included with personal training?",
          a: "Detailed medical or personalized diet plans belong to licensed dietitians. As your coach, I provide practical healthy eating guidance and monitor your everyday nutrition habits alongside training.",
        },
      ],
      ctaBoxTitle: "Ready to Start 1-on-1 Training in Adana?",
      ctaBoxDesc:
        "Share your goals and weekly availability so we can map out the right in-person plan for you.",
      ctaWhatsapp: "Message on WhatsApp",
      ctaContact: "Fill Out Contact Form",
      otherServiceLabel: "Looking for remote coaching instead?",
      otherServiceTitle: "Explore Online Fitness Coaching",
      otherServiceHref: "/en/online-fitness-coaching",
    },
  },
  "online-coaching": {
    tr: {
      id: "online-coaching",
      planId: "online",
      slug: "online-fitness-koclugu",
      breadcrumbHome: "Ana Sayfa",
      breadcrumbCurrent: "Online Fitness Koçluğu",
      backHomeLabel: "Ana sayfaya dön",
      metaTitle: "Online Fitness Koçluğu — Kişiye Özel Uzaktan Takip",
      metaDescription:
        "Abdullah Aşık ile Türkiye'den ve dünyanın her yerinden online fitness koçluğu. Kişiye özel antrenman programı, sınırsız WhatsApp desteği ve detaylı ilerleme takibi.",
      serviceSchemaName: "Online Fitness Koçluğu",
      serviceType: "Online Fitness Coaching",
      areaServed: "worldwide",
      badge: "TÜRKİYE & DÜNYA GENELİ • ONLINE KOÇLUK",
      h1A: "Online Fitness Koçluğu",
      h1B: "Bilimsel Uzaktan Takip.",
      intro:
        "Dünyanın neresinde olursan ol, geliştirdiğim özel takip sistemi, kişiye özel antrenman planlaması ve sınırsız WhatsApp iletişimiyle hedeflerine planlı ve sürdürülebilir biçimde ilerle.",
      primaryCta: "WhatsApp'tan Bilgi Al",
      secondaryCta: "İletişim Formuna Git",
      modelTitle: "Online Fitness Koçluğu Nasıl İşler?",
      modelSubtitle:
        "Yönsüz ve tek başına çalışmak yerine her aşamada ulaşabileceğin profesyonel eğitmen desteği.",
      modelCards: [
        {
          title: "Sınırsız WhatsApp Desteği",
          desc: "Sorularına hızlı yanıt alarak antrenman sürecinde takıldığın her noktada doğrudan rehberlik al.",
        },
        {
          title: "Esnek Program Güncelleme",
          desc: "Yaşam tempona, ekipman olanaklarına ve gelişim hızına göre programın düzenli olarak güncellenir.",
        },
        {
          title: "Detaylı İlerleme Takibi",
          desc: "Geliştirilen takip sistemiyle ilerlemen net şekilde izlenir, motivasyon ve disiplin sürekli desteklenir.",
        },
      ],
      audienceTitle: "Online Fitness Koçluğu Kimler İçin Uygun?",
      audienceSubtitle:
        "Evde ya da kendi spor salonunda profesyonel rehberlikle ilerlemek isteyen herkes için uygundur.",
      audienceItems: [
        "Adana dışında yaşayan ancak bilimsel ve kişiye özel antrenman takibi almak isteyenler",
        "Kendi spor salonunda veya ev ortamında ne yapacağını bilerek verimli çalışmak isteyenler",
        "Kilo verme, kilo alma, kuvvet ve hipertrofi hedeflerinde düzenli takip arayanlar",
        "Yoğun iş veya okul temposuna göre esnek ama disiplinli bir antrenman rutini kurmak isteyenler",
        "Sorularına doğrudan uzman yanıtı alarak sakatlanma riskini azaltmak isteyenler",
      ],
      processTitle: "4 Adımda Online Koçluk Süreci",
      processSubtitle:
        "Başlangıç analizinden düzenli program güncellemelerine kadar net takip sistemi.",
      processSteps: [
        {
          number: "01",
          title: "Detaylı Bilgi & Hedef Analizi",
          desc: "Yaş, cinsiyet, vücut tipi, spor geçmişi, yaşam temposu ve varsa sağlık durumun kapsamlı olarak değerlendirilir.",
        },
        {
          number: "02",
          title: "Kişiye Özel Program Hazırlığı",
          desc: "Ev veya spor salonu imkânlarına, anatomine ve hedeflerine uygun tamamen sana özel antrenman programı hazırlanır.",
        },
        {
          number: "03",
          title: "Uygulama & Sınırsız WhatsApp Desteği",
          desc: "Antrenman sürecinde aklına takılan her soru ve yönlendirme ihtiyacı için doğrudan WhatsApp üzerinden iletişim kurulur.",
        },
        {
          number: "04",
          title: "İlerleme Takibi & Esnek Güncelleme",
          desc: "Detaylı ilerleme takibi doğrultusunda programın gelişimine paralel olarak esnek biçimde güncellenir.",
        },
      ],
      approachTitle: "Ezberden Uzak, Uluslararası Standartlarda Koçluk",
      approachSubtitle:
        "Spor Yöneticiliği akademik temeli, 2019'dan bu yana saha tecrübesi ve uluslararası sertifikasyonlar.",
      approachBody:
        "Online koçlukta başarı, kişiye özel doğru plan ile sürece olan istikrarlı bağlılığın birleşiminden doğar. EREPS ve NASM sertifikasyonlarıyla desteklenen bilimsel yaklaşımı, her aşamada ulaşılabilir iletişimle birleştirerek kalıcı sonuçlar üretmeyi hedefliyorum.",
      credentialsTitle: "Uzmanlık Eğitimlerim",
      credentials: [
        {
          label: "EREPS (Avrupa Egzersiz Profesyonelleri Sicili)",
          value: "EQF Seviye 4",
        },
        {
          label: "NASM (Ulusal Spor Hekimliği Akademisi)",
          value: "CPT",
        },
        {
          label: "MAC Akademi",
          value: "Eğitim",
        },
      ],
      techniquesTitle: "Koçluk Kapsamındaki Çalışma Alanları",
      techniques: [
        "Kilo Kontrolü (Kilo Alma – Kilo Verme)",
        "Kuvvet ve Hipertrofi Antrenmanı",
        "Postür Analizi ve Düzeltici Egzersiz Planlaması",
        "Kardiyovasküler Antrenman Planlaması",
      ],
      packageSectionTitle: "Online Koçluk Paketi Özeti",
      packageSectionSubtitle:
        "Aylık düzenli takip ve esnek güncelleme ile sürdürülebilir gelişim.",
      packagePrimaryCta: "WhatsApp'tan Başla",
      packageSecondaryCta: "Tüm Paketleri Gör",
      faqTitleA: "Online Fitness Koçluğu",
      faqTitleB: "Sıkça Sorulan Sorular",
      faqSubtitle:
        "Uzaktan antrenman takibi ve online koçluk süreci hakkında merak edilenler.",
      faqItems: [
        {
          q: "Online fitness koçluğunda gerçekten ilerleme kaydedebilir miyim?",
          a: "Elbette; sonuç kişinin sürece olan bağlılığı ve doğru yönlendirmeyle doğrudan ilişkilidir. Sana özel hazırlanmış program ve her zaman ulaşabileceğin eğitmen desteği, yönsüz çalışmaya kıyasla çok daha hızlı ve sağlıklı ilerleme sağlar.",
        },
        {
          q: "Program gerçekten bana özel mi hazırlanıyor?",
          a: "Evet. Hedeflerin başta olmak üzere yaşın, cinsiyetin, vücut tipin, fiziksel aktivite düzeyin, yaşam tarzın ve varsa sağlık problemlerin dikkate alınarak tamamen sana özel plan oluşturulur.",
        },
        {
          q: "Evde veya farklı bir spor salonunda çalışabilir miyim?",
          a: "Evet. Antrenman planlaması bulunduğun ortamın ekipman koşullarına ve haftalık zamanına göre hem spor salonuna hem ev düzenine uyarlanabilir.",
        },
        {
          q: "Online koçluk paketinde beslenme önerileri yer alıyor mu?",
          a: "Detaylı ve kişiye özel diyet programları lisanslı diyetisyenlerin alanına girer. Bir antrenör olarak sağlıklı beslenme konusunda doğru yönlendirmeler yapıyor, alışkanlıklarını takip ediyor ve pratik tavsiyeler sunuyorum.",
        },
        {
          q: "Motivasyonumu kaybettiğim dönemlerde süreç nasıl ilerliyor?",
          a: "Motivasyon iniş çıkış yaşayabilir; bu nedenle önceliğimiz disiplinli bir alışkanlık ve sürdürülebilir rutin oluşturmaktır. Süreç boyunca düzenli iletişim ve rehberlikle hedefine istikrarlı şekilde bağlı kalmanı destekliyorum.",
        },
      ],
      ctaBoxTitle: "Online Fitness Koçluğuna Bugün Başlamaya Hazır mısın?",
      ctaBoxDesc:
        "Hedefini ve çalışma ortamını paylaş; sana özel online takip planını hemen netleştirelim.",
      ctaWhatsapp: "WhatsApp'tan Yaz",
      ctaContact: "İletişim Formunu Doldur",
      otherServiceLabel: "Adana'da yüz yüze ders mi arıyorsun?",
      otherServiceTitle: "Adana Personal Trainer sayfasını incele",
      otherServiceHref: "/tr/adana-personal-trainer",
    },
    en: {
      id: "online-coaching",
      planId: "online",
      slug: "online-fitness-coaching",
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Online Fitness Coaching",
      backHomeLabel: "Back to home",
      metaTitle: "Online Fitness Coaching — Personalized Remote Training",
      metaDescription:
        "Science-based online fitness coaching worldwide with Abdullah Aşık. Personalized workout programming, unlimited WhatsApp support, and detailed progress tracking.",
      serviceSchemaName: "Online Fitness Coaching",
      serviceType: "Online Fitness Coaching",
      areaServed: "worldwide",
      badge: "WORLDWIDE • REMOTE COACHING",
      h1A: "Online Fitness Coaching",
      h1B: "Science-Based Remote Tracking.",
      intro:
        "No matter where you live, build lasting results with my custom tracking system, individualized training programming, and unlimited WhatsApp coaching support.",
      primaryCta: "Message on WhatsApp",
      secondaryCta: "Go to Contact Form",
      modelTitle: "How Online Fitness Coaching Works",
      modelSubtitle:
        "Replace guesswork with a structured program and direct access to your coach every step of the way.",
      modelCards: [
        {
          title: "Unlimited WhatsApp Support",
          desc: "Get timely answers to your questions and ongoing coaching feedback whenever you need guidance.",
        },
        {
          title: "Flexible Program Updates",
          desc: "Your training plan adapts as your schedule, equipment access, and performance capacity evolve.",
        },
        {
          title: "Detailed Progress Tracking",
          desc: "Structured progress monitoring keeps your training purposeful, measurable, and consistent.",
        },
      ],
      audienceTitle: "Who Is Online Fitness Coaching For?",
      audienceSubtitle:
        "Built for anyone training at home or at a local gym who wants expert structure and accountability.",
      audienceItems: [
        "Clients outside Adana who want science-based, individualized personal coaching",
        "Home or gym trainees looking to stop guessing and follow a clear, structured workout plan",
        "People pursuing weight management, strength, or hypertrophy goals with consistent tracking",
        "Busy professionals and students needing flexible yet disciplined weekly programming",
        "Anyone wanting direct coach access to train safely and make steady progress",
      ],
      processTitle: "4-Step Online Coaching Process",
      processSubtitle:
        "A clear remote workflow from initial assessment to continuous plan updates.",
      processSteps: [
        {
          number: "01",
          title: "Profile & Goal Assessment",
          desc: "We review your goals, age, gender, body type, activity level, lifestyle, and any health considerations.",
        },
        {
          number: "02",
          title: "Individualized Program Design",
          desc: "Your workout plan is built from scratch around your anatomy, goals, and home or gym equipment.",
        },
        {
          number: "03",
          title: "Execution & WhatsApp Support",
          desc: "You train on your schedule with unlimited WhatsApp access for questions, adjustments, and ongoing guidance.",
        },
        {
          number: "04",
          title: "Tracking & Flexible Updates",
          desc: "Progress is monitored closely so your plan is updated flexibly to keep results moving forward.",
        },
      ],
      approachTitle: "Evidence-Based Remote Coaching, Zero Templates",
      approachSubtitle:
        "Sports Management academic background since 2018, coaching experience since 2019, and international certifications.",
      approachBody:
        "Effective online coaching combines an individualized, science-based plan with steady commitment. Backed by EREPS and NASM standards, I guide clients around the world toward sustainable physical and mental progress.",
      credentialsTitle: "Specialized Certifications",
      credentials: [
        {
          label: "EREPS (European Register of Exercise Professionals)",
          value: "EQF Level 4",
        },
        {
          label: "NASM (National Academy of Sports Medicine)",
          value: "CPT",
        },
        {
          label: "MAC Academy",
          value: "Training",
        },
      ],
      techniquesTitle: "Core Coaching Focus Areas",
      techniques: [
        "Weight Management (Weight Loss & Gain)",
        "Strength and Hypertrophy Training",
        "Posture Analysis and Corrective Exercise Planning",
        "Cardiovascular Training Planning",
      ],
      packageSectionTitle: "Online Coaching Package Overview",
      packageSectionSubtitle:
        "Monthly personalized coaching with unlimited messaging and flexible plan updates.",
      packagePrimaryCta: "Start via WhatsApp",
      packageSecondaryCta: "View All Plans",
      faqTitleA: "Online Fitness Coaching",
      faqTitleB: "FAQ",
      faqSubtitle:
        "Answers to common questions about remote programming and online coaching.",
      faqItems: [
        {
          q: "Can I truly make progress with online fitness coaching?",
          a: "Yes, progress depends on consistent commitment paired with the right plan. Having a tailored workout program and direct access to your coach delivers far faster and safer progress than training alone without direction.",
        },
        {
          q: "Is the workout plan customized specifically for me?",
          a: "Yes. Your plan is built around your goals, age, gender, body type, current activity level, daily schedule, and any health considerations.",
        },
        {
          q: "Can I train at home or at my own gym?",
          a: "Yes. Programming is adapted to your available equipment and schedule, whether you work out at a commercial gym or at home.",
        },
        {
          q: "Does online coaching include a diet plan?",
          a: "Detailed personalized diet plans fall under licensed dietitians. As a fitness coach, I guide you on healthy eating principles, track habits, and share practical recommendations to support your training.",
        },
        {
          q: "What happens if my motivation drops during the process?",
          a: "Motivation naturally fluctuates, which is why we prioritize building disciplined habits and a sustainable routine. Direct WhatsApp support and structured tracking help keep you steady toward your goal.",
        },
      ],
      ctaBoxTitle: "Ready to Start Online Fitness Coaching?",
      ctaBoxDesc:
        "Share your goals and training setup so we can build a sustainable remote plan tailored to you.",
      ctaWhatsapp: "Message on WhatsApp",
      ctaContact: "Fill Out Contact Form",
      otherServiceLabel: "Looking for in-person training in Adana?",
      otherServiceTitle: "Explore Adana Personal Trainer",
      otherServiceHref: "/en/adana-personal-trainer",
    },
  },
};

export function buildServiceMetadata(
  serviceId: ServiceId,
  locale: Locale,
): Metadata {
  const content = servicesData[serviceId][locale];
  const canonicalUrl = getServiceUrl(serviceId, locale);
  const trUrl = getServiceUrl(serviceId, "tr");
  const enUrl = getServiceUrl(serviceId, "en");
  const ogImageUrl = `${SITE_URL}/${locale}/opengraph-image`;

  return {
    metadataBase: new URL(SITE_URL),
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "tr-TR": trUrl,
        "en-US": enUrl,
        "x-default": trUrl,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${content.metaTitle} | Abdullah Aşık`,
      description: content.metaDescription,
      siteName: "Abdullah Aşık",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Abdullah Aşık",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.metaTitle} | Abdullah Aşık`,
      description: content.metaDescription,
      images: [ogImageUrl],
    },
  };
}
