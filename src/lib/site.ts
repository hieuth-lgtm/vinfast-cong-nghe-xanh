export const siteConfig = {
  name: process.env.NEXT_PUBLIC_DEALER_NAME || "VinFast Công Nghệ Xanh",
  shortName: "Công Nghệ Xanh",
  description:
    "Đại lý xe máy điện VinFast Công Nghệ Xanh — tư vấn, lái thử, báo giá và hỗ trợ trả góp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vinfastcongnghexanh.vn",
  hotline: process.env.NEXT_PUBLIC_HOTLINE || "0916380707",
  hotlineDisplay: process.env.NEXT_PUBLIC_HOTLINE_DISPLAY || "091 638 07 07",
  hotline2: process.env.NEXT_PUBLIC_HOTLINE_2 || "0816232389",
  hotline2Display: process.env.NEXT_PUBLIC_HOTLINE_2_DISPLAY || "0816.2323.89",
  zalo: process.env.NEXT_PUBLIC_ZALO || "0916380707",
  email: process.env.NEXT_PUBLIC_EMAIL || "vinfastcongnghexanh@gmail.com",
  address:
    process.env.NEXT_PUBLIC_ADDRESS ||
    "E6/159-160, Quốc Lộ 50, Xã Bình Hưng, Thành phố Hồ Chí Minh, Việt Nam",
  legal: {
    companyName:
      process.env.NEXT_PUBLIC_COMPANY_NAME ||
      "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ XE ĐIỆN CÔNG NGHỆ XANH",
    companyShortName:
      process.env.NEXT_PUBLIC_COMPANY_SHORT_NAME || "CÔNG TY XE ĐIỆN CÔNG NGHỆ XANH",
    taxCode: process.env.NEXT_PUBLIC_TAX_CODE || "0318760757",
    representative: process.env.NEXT_PUBLIC_REPRESENTATIVE || "Trần Lê Trung Hiếu",
    /** Link xác minh trên online.gov.vn (Home/WebDetails/xxxxx) sau khi được Bộ Công Thương duyệt */
    moitVerifyUrl:
      process.env.NEXT_PUBLIC_MOIT_VERIFY_URL || "https://online.gov.vn/",
    moitBadgeSrc: "/img/legal/bo-cong-thuong.png",
  },
};
