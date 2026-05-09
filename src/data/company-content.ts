import type { Locale } from "@/lib/i18n";

type Market = { name: string; detail: string; share: number; shortLabel: string };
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
      heroTitle: "Nhà sản xuất may mặc uy tín từ Thanh Hóa cho thị trường xuất khẩu",
      heroSubtitle:
        "CÔNG TY TNHH TMDV MAY HOÀNG ANH cung cấp giải pháp gia công may mặc với đội ngũ lành nghề, hệ thống máy móc hiện đại và cam kết chất lượng ổn định.",
      aboutTitle: "Năng lực sản xuất thực tế của MAY HOÀNG ANH",
      aboutText:
        "Thành lập từ năm 2022, công ty có diện tích nhà xưởng khoảng 1.000m2, tập trung vào gia công quần áo xuất khẩu với phương châm UY TÍN - CHẤT LƯỢNG - HIỆU QUẢ.",
      productTitle: "Danh mục sản phẩm",
      whyTitle: "Vì sao chọn chúng tôi",
      factoryTitle: "Hệ thống nhà xưởng & sản xuất",
      machineryTitle: "Thiết bị và máy móc",
      marketTitle: "Thị trường xuất khẩu",
      ctaTitle: "Tìm đối tác sản xuất dài hạn?",
      ctaText: "Liên hệ để nhận tư vấn giải pháp phù hợp với yêu cầu sản phẩm và thị trường mục tiêu của bạn.",
      stats: [
        { label: "Năm thành lập", value: "2022" },
        { label: "Diện tích nhà xưởng", value: "1.000m2" },
        { label: "Tổng thiết bị", value: "359" },
      ],
      features: [
        { title: "Đội ngũ lành nghề", detail: "Nhân sự kỹ thuật và công nhân có kinh nghiệm thực tế trong sản xuất may mặc xuất khẩu." },
        { title: "Chất lượng ổn định", detail: "Kiểm soát quy trình theo từng công đoạn để đáp ứng yêu cầu chất lượng của khách hàng." },
        { title: "Gia công linh hoạt", detail: "Đáp ứng đa dạng sản phẩm từ áo quần thời trang đến các dòng sản phẩm chuyên dụng." },
      ],
    },
    about: {
      title: "Giới thiệu doanh nghiệp",
      intro: "CÔNG TY TNHH TMDV MAY HOÀNG ANH do ông Lê Huy Hoàng làm Giám đốc, hoạt động trong lĩnh vực gia công và xuất khẩu hàng may mặc.",
      mission: "Sứ mệnh: cung cấp sản phẩm may mặc chất lượng cao, ổn định cho khách hàng trong và ngoài nước.",
      vision: "Tầm nhìn: trở thành đối tác sản xuất tin cậy cho các đơn hàng xuất khẩu tại các thị trường khó tính.",
    },
    products: {
      title: "Sản phẩm",
      intro: "Một số mặt hàng xuất khẩu chủ lực đang sản xuất tại công ty.",
      categories: [
        { name: "Áo bảo hộ lao động", detail: "Dòng sản phẩm phục vụ môi trường sản xuất và công nghiệp." },
        { name: "Quần tây & quần golf", detail: "Sản phẩm chú trọng form dáng, đường may và độ hoàn thiện." },
        { name: "Áo khoác & áo cổ tròn", detail: "Đáp ứng yêu cầu đa dạng chất liệu và thiết kế." },
        { name: "Quần đùi, chân váy, quần", detail: "Sản xuất linh hoạt theo yêu cầu đơn hàng xuất khẩu." },
      ],
    },
    factory: {
      title: "Nhà máy & Thiết bị",
      intro: "Nhà xưởng gồm khu văn phòng kỹ thuật, nhà cắt, kho nguyên phụ liệu và khu vực sản xuất.",
      highlights: ["Nhà xưởng diện tích khoảng 1.000m2", "Khu văn phòng & phòng kỹ thuật riêng", "Nhà cắt, kho nguyên phụ liệu và khu sản xuất"],
      machines: [
        { name: "Máy 1 kim", count: "85" },
        { name: "Máy 2 kim", count: "15" },
        { name: "Máy vắt sổ 4 chỉ/5 chỉ", count: "30" },
        { name: "Máy Kansai + Kansai lưng", count: "16" },
        { name: "Máy móc khác (ép nhiệt, cắt vải, bàn là...)", count: "213" },
      ],
    },
    markets: {
      title: "Thị trường xuất khẩu",
      intro: "Sản phẩm của công ty đã xuất khẩu tới các thị trường yêu cầu chất lượng cao.",
      list: [
        {
          name: "Hàn Quốc - 40%",
          shortLabel: "KOREA",
          share: 40,
          detail: "Thị trường xuất khẩu lớn nhất, yêu cầu cao về tiến độ và chất lượng thành phẩm.",
        },
        {
          name: "EU - 30%",
          shortLabel: "EU",
          share: 30,
          detail: "Nhóm khách hàng ưu tiên tiêu chuẩn kỹ thuật, độ ổn định và quy cách sản phẩm.",
        },
        {
          name: "Hoa Kỳ - 15%",
          shortLabel: "US",
          share: 15,
          detail: "Duy trì đơn hàng đều đặn cho các dòng sản phẩm có yêu cầu hoàn thiện cao.",
        },
        {
          name: "Nhật Bản - 10%",
          shortLabel: "JP",
          share: 10,
          detail: "Tập trung các đơn hàng yêu cầu độ chính xác và kiểm soát chất lượng nghiêm ngặt.",
        },
        {
          name: "Thị trường khác - 5%",
          shortLabel: "Other",
          share: 5,
          detail: "Mở rộng hợp tác linh hoạt với các thị trường tiềm năng khác.",
        },
      ],
    },
    contact: {
      title: "Liên hệ",
      intro: "Kết nối với đội ngũ chúng tôi để trao đổi yêu cầu sản xuất.",
      address: "Thôn Các, xã Các Sơn, Nghi Sơn, Thanh Hóa",
      phone: "0946 862 569",
      email: "Mayhoanganh.th@gmail.com",
    },
    footer: { text: "Mã số thuế: 2802978478 | Ngân hàng ACB chi nhánh Thanh Hóa | STK: 136286868" },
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
      heroTitle: "A trusted garment manufacturing company from Thanh Hoa for export markets",
      heroSubtitle:
        "HOANG ANH GARMENT provides export-oriented garment manufacturing with skilled teams, modern equipment, and stable production quality.",
      aboutTitle: "Practical production capability of HOANG ANH GARMENT",
      aboutText:
        "Established in 2022 with an approximately 1,000m2 facility, the company focuses on garment manufacturing under the operating principle: Prestige - Quality - Efficiency.",
      productTitle: "Product categories",
      whyTitle: "Why choose us",
      factoryTitle: "Factory and production infrastructure",
      machineryTitle: "Equipment and machinery",
      marketTitle: "Export markets",
      ctaTitle: "Looking for a long-term manufacturing partner?",
      ctaText: "Contact us for a tailored production solution aligned with your product specs and target market.",
      stats: [
        { label: "Established", value: "2022" },
        { label: "Factory area", value: "1,000m2" },
        { label: "Total equipment", value: "359" },
      ],
      features: [
        { title: "Skilled workforce", detail: "Experienced technical and production teams for export garment programs." },
        { title: "Stable quality", detail: "Process-based control at each production stage for reliable output." },
        { title: "Flexible manufacturing", detail: "Supports diverse garment categories with adaptable order capacity." },
      ],
    },
    about: {
      title: "About us",
      intro: "HOANG ANH GARMENT Co., Ltd. is led by Director Le Huy Hoang and specializes in garment manufacturing and export.",
      mission: "Mission: deliver stable, high-quality garment products for domestic and international clients.",
      vision: "Vision: become a trusted manufacturing partner for demanding export markets.",
    },
    products: {
      title: "Products",
      intro: "Core export product groups currently manufactured by the company.",
      categories: [
        { name: "Protective workwear tops", detail: "Garments designed for industrial and workwear use cases." },
        { name: "Trousers and golf pants", detail: "Products focused on fit, finishing, and seam quality." },
        { name: "Jackets and crew-neck tops", detail: "Flexible manufacturing for varied materials and styles." },
        { name: "Shorts, skirts, and pants", detail: "Adaptable production according to export order requirements." },
      ],
    },
    factory: {
      title: "Factory & Equipment",
      intro: "The facility includes office and technical blocks, cutting area, material warehouse, and production zone.",
      highlights: ["Approx. 1,000m2 facility", "Dedicated office and technical department", "Cutting house, material warehouse, and production area"],
      machines: [
        { name: "Single-needle machines", count: "85" },
        { name: "Double-needle machines", count: "15" },
        { name: "4-thread and 5-thread overlock machines", count: "30" },
        { name: "Kansai and waistband Kansai machines", count: "16" },
        { name: "Other equipment (heat press, cutting, ironing...)", count: "213" },
      ],
    },
    markets: {
      title: "Export markets",
      intro: "Our products have reached markets with strict quality expectations.",
      list: [
        {
          name: "South Korea - 40%",
          shortLabel: "KOREA",
          share: 40,
          detail: "Largest export destination with strict delivery timeline and quality expectations.",
        },
        {
          name: "European Union - 30%",
          shortLabel: "EU",
          share: 30,
          detail: "Core region prioritizing technical consistency and reliable garment quality.",
        },
        {
          name: "United States - 15%",
          shortLabel: "US",
          share: 15,
          detail: "Stable order volume for product lines requiring premium finishing standards.",
        },
        {
          name: "Japan - 10%",
          shortLabel: "JP",
          share: 10,
          detail: "Programs demanding precision sewing and strict quality control performance.",
        },
        {
          name: "Other markets - 5%",
          shortLabel: "Other",
          share: 5,
          detail: "Flexible expansion into additional international customer markets.",
        },
      ],
    },
    contact: {
      title: "Contact",
      intro: "Get in touch with our team to discuss your manufacturing requirements.",
      address: "Thon Cac, Cac Son Commune, Nghi Son, Thanh Hoa, Vietnam",
      phone: "0946 862 569",
      email: "Mayhoanganh.th@gmail.com",
    },
    footer: { text: "Tax code: 2802978478 | ACB Thanh Hoa branch | Bank account: 136286868" },
  },
};
