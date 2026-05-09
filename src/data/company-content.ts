import type { Locale } from "@/lib/i18n";

type Market = { name: string; detail: string };
type Product = { name: string; detail: string };
type Feature = { title: string; detail: string };
type Machine = { name: string; count: string };

type Dictionary = {
  siteName: string;
  fullCompanyName: string;
  brandSubtitle: string;
  nav: { home: string; about: string; products: string; factory: string; markets: string; contact: string };
  common: {
    learnMore: string;
    contactNow: string;
    language: string;
    backToHome: string;
    underConstructionTitle: string;
    underConstructionDescription: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    aboutTitle: string;
    aboutText: string;
    productTitle: string;
    whyTitle: string;
    factoryTitle: string;
    machineryTitle: string;
    marketTitle: string;
    ctaTitle: string;
    ctaText: string;
    stats: { label: string; value: string }[];
    features: Feature[];
  };
  about: { title: string; intro: string; mission: string; vision: string };
  products: { title: string; intro: string; categories: Product[] };
  factory: { title: string; intro: string; highlights: string[]; machines: Machine[] };
  markets: { title: string; intro: string; list: Market[] };
  contact: { title: string; intro: string; address: string; phone: string; email: string };
  footer: { text: string };
};

export const dictionary: Record<Locale, Dictionary> = {
  vi: {
    siteName: "HOANG ANH GARMENT",
    fullCompanyName: "CONG TY TNHH TMDV MAY HOANG ANH",
    brandSubtitle: "Vietnam Garment Manufacturing & Export",
    nav: {
      home: "Trang chủ",
      about: "Giới thiệu",
      products: "Sản phẩm",
      factory: "Nhà máy & Thiết bị",
      markets: "Thị trường xuất khẩu",
      contact: "Liên hệ",
    },
    common: {
      learnMore: "Tìm hiểu thêm",
      contactNow: "Liên hệ ngay",
      language: "Ngôn ngữ",
      backToHome: "Quay về trang chủ",
      underConstructionTitle: "Trang đang được hoàn thiện",
      underConstructionDescription:
        "Nội dung chi tiết sẽ sớm được cập nhật. Vui lòng quay lại sau hoặc liên hệ để nhận thông tin trực tiếp.",
    },
    home: {
      heroTitle: "Đối tác sản xuất may mặc uy tín cho thị trường toàn cầu",
      heroSubtitle:
        "Chúng tôi cung cấp giải pháp gia công và xuất khẩu hàng may mặc chất lượng cao, quy trình chuẩn quốc tế, giao hàng đúng hạn.",
      aboutTitle: "Năng lực sản xuất chuyên nghiệp từ Việt Nam",
      aboutText:
        "Doanh nghiệp chuyên sản xuất và xuất khẩu hàng may mặc với hệ thống quản lý chất lượng, đội ngũ kỹ thuật giàu kinh nghiệm và năng lực đáp ứng đơn hàng lớn.",
      productTitle: "Danh mục sản phẩm",
      whyTitle: "Vì sao chọn chúng tôi",
      factoryTitle: "Nhà máy hiện đại",
      machineryTitle: "Thiết bị chủ lực",
      marketTitle: "Thị trường xuất khẩu",
      ctaTitle: "Tìm đối tác sản xuất dài hạn?",
      ctaText: "Liên hệ để nhận tư vấn giải pháp phù hợp với yêu cầu sản phẩm và thị trường mục tiêu của bạn.",
      stats: [
        { label: "Năm kinh nghiệm", value: "15+" },
        { label: "Sản phẩm/tháng", value: "500K+" },
        { label: "Thị trường xuất khẩu", value: "20+" },
      ],
      features: [
        { title: "Chất lượng ổn định", detail: "Quy trình kiểm soát chất lượng đa lớp, đáp ứng tiêu chuẩn xuất khẩu." },
        { title: "Giao hàng đúng hạn", detail: "Lập kế hoạch sản xuất linh hoạt, đảm bảo tiến độ và minh bạch." },
        { title: "Năng lực OEM/ODM", detail: "Hỗ trợ từ phát triển mẫu đến sản xuất hàng loạt." },
      ],
    },
    about: {
      title: "Giới thiệu doanh nghiệp",
      intro: "Chúng tôi là công ty may mặc định hướng xuất khẩu, tập trung vào chất lượng, tuân thủ và hợp tác bền vững.",
      mission: "Sứ mệnh: mang đến sản phẩm may mặc đáng tin cậy cho các thương hiệu quốc tế.",
      vision: "Tầm nhìn: trở thành đối tác sản xuất chiến lược hàng đầu tại khu vực.",
    },
    products: {
      title: "Sản phẩm",
      intro: "Danh mục sản phẩm may mặc chủ lực phục vụ nhiều thị trường xuất khẩu.",
      categories: [
        { name: "Áo thun & polo", detail: "Sản xuất theo yêu cầu chất liệu và thông số kỹ thuật." },
        { name: "Áo sơ mi", detail: "Đa dạng form dáng, phù hợp thị trường doanh nghiệp và bán lẻ." },
        { name: "Quần thể thao & casual", detail: "Tối ưu độ bền, thoải mái và hiệu suất sử dụng." },
        { name: "Đồng phục", detail: "Thiết kế đồng bộ thương hiệu, sản xuất số lượng lớn." },
      ],
    },
    factory: {
      title: "Nhà máy & Thiết bị",
      intro: "Hạ tầng sản xuất được đầu tư đồng bộ, tối ưu hiệu suất và chất lượng.",
      highlights: ["Diện tích nhà xưởng 12,000m2", "Hệ thống kiểm soát chất lượng nội bộ", "Quy trình sản xuất khép kín"],
      machines: [
        { name: "Máy may công nghiệp", count: "800+" },
        { name: "Máy cắt tự động", count: "40+" },
        { name: "Máy kiểm kim", count: "20+" },
      ],
    },
    markets: {
      title: "Thị trường xuất khẩu",
      intro: "Tỷ trọng thị trường xuất khẩu hiện tại của doanh nghiệp theo khu vực đối tác chính.",
      list: [
        { name: "Hàn Quốc - 40%", detail: "Thị trường chủ lực, ưu tiên các dòng sản phẩm thời trang và casual chất lượng cao." },
        { name: "EU - 30%", detail: "Tập trung vào tiêu chuẩn kỹ thuật, tính bền vững và yêu cầu compliance nghiêm ngặt." },
        { name: "Hoa Kỳ - 15%", detail: "Duy trì năng lực giao hàng ổn định cho các đơn hàng có yêu cầu chất lượng cao." },
        { name: "Nhật Bản - 10%", detail: "Đáp ứng yêu cầu cao về độ hoàn thiện chi tiết, form dáng và kiểm soát chất lượng." },
        { name: "Thị trường khác - 5%", detail: "Mở rộng linh hoạt sang các thị trường tiềm năng khác theo từng giai đoạn." },
      ],
    },
    contact: {
      title: "Liên hệ",
      intro: "Kết nối với đội ngũ chúng tôi để trao đổi yêu cầu sản xuất.",
      address: "KCN Tân Bình, TP. Hồ Chí Minh, Việt Nam",
      phone: "+84 28 1234 5678",
      email: "sales@vietgarmentexport.com",
    },
    footer: { text: "Doanh nghiệp sản xuất và xuất khẩu may mặc chuyên nghiệp từ Việt Nam." },
  },
  en: {
    siteName: "HOANG ANH GARMENT",
    fullCompanyName: "CONG TY TNHH TMDV MAY HOANG ANH",
    brandSubtitle: "Vietnam Garment Manufacturing & Export",
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      factory: "Factory & Equipment",
      markets: "Export Markets",
      contact: "Contact",
    },
    common: {
      learnMore: "Learn more",
      contactNow: "Contact now",
      language: "Language",
      backToHome: "Back to home",
      underConstructionTitle: "This page is under construction",
      underConstructionDescription:
        "Detailed content will be published soon. Please check back later or contact us directly for information.",
    },
    home: {
      heroTitle: "A trusted garment manufacturing partner for global markets",
      heroSubtitle:
        "We provide high-quality garment manufacturing and export services with international-standard processes and reliable delivery timelines.",
      aboutTitle: "Professional manufacturing capability from Vietnam",
      aboutText:
        "We are an export-focused garment manufacturer with strong quality management, experienced technical teams, and scalable production capacity.",
      productTitle: "Product categories",
      whyTitle: "Why choose us",
      factoryTitle: "Modern factory showcase",
      machineryTitle: "Key machinery",
      marketTitle: "Export markets",
      ctaTitle: "Looking for a long-term manufacturing partner?",
      ctaText: "Contact us for a tailored production solution aligned with your product specs and target market.",
      stats: [
        { label: "Years of experience", value: "15+" },
        { label: "Units per month", value: "500K+" },
        { label: "Export markets", value: "20+" },
      ],
      features: [
        { title: "Consistent quality", detail: "Multi-layer quality control aligned with export standards." },
        { title: "On-time delivery", detail: "Flexible planning with transparent production milestones." },
        { title: "OEM/ODM capability", detail: "From sample development to full-scale production." },
      ],
    },
    about: {
      title: "About us",
      intro: "We are an export-oriented garment company focused on quality, compliance, and long-term partnerships.",
      mission: "Mission: deliver reliable garment products to international brands.",
      vision: "Vision: become a leading strategic manufacturing partner in the region.",
    },
    products: {
      title: "Products",
      intro: "Core garment product lines serving various international markets.",
      categories: [
        { name: "T-shirts & polos", detail: "Built to custom fabric and technical requirements." },
        { name: "Shirts", detail: "Multiple fits for corporate and retail distribution." },
        { name: "Sports & casual bottoms", detail: "Optimized for durability and user comfort." },
        { name: "Uniforms", detail: "Brand-aligned design with scalable production volume." },
      ],
    },
    factory: {
      title: "Factory & Equipment",
      intro: "Integrated production infrastructure built for efficiency and quality.",
      highlights: ["12,000m2 manufacturing facility", "In-house quality management system", "End-to-end production workflow"],
      machines: [
        { name: "Industrial sewing machines", count: "800+" },
        { name: "Automatic cutting machines", count: "40+" },
        { name: "Needle detectors", count: "20+" },
      ],
    },
    markets: {
      title: "Export markets",
      intro: "Current export market distribution across key international customer regions.",
      list: [
        { name: "South Korea - 40%", detail: "Primary market, focused on premium fashion and casual garment programs." },
        { name: "European Union - 30%", detail: "Aligned with strict technical standards, sustainability targets, and compliance." },
        { name: "United States - 15%", detail: "Stable volume with high expectations for quality consistency and delivery." },
        { name: "Japan - 10%", detail: "High-detail programs requiring precision finishing and strong quality control." },
        { name: "Other markets - 5%", detail: "Flexible expansion into additional potential markets by growth phase." },
      ],
    },
    contact: {
      title: "Contact",
      intro: "Get in touch with our team to discuss your manufacturing requirements.",
      address: "Tan Binh Industrial Zone, Ho Chi Minh City, Vietnam",
      phone: "+84 28 1234 5678",
      email: "sales@vietgarmentexport.com",
    },
    footer: { text: "Professional garment manufacturing and export partner from Vietnam." },
  },
};
