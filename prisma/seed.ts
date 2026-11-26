import { readFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const colorVariants = JSON.parse(
  readFileSync(path.join(process.cwd(), "scripts/color-variants.json"), "utf8"),
) as Record<string, Array<{ hex: string; name: string; imageUrl: string }>>;

const COLOR_NAMES: Record<string, string> = {
  "#102027": "Đen",
  "#212121": "Đen",
  "#000000": "Đen bóng",
  "#ffffff": "Trắng",
  "#f5f5f5": "Trắng ngọc trai",
  "#b71c1c": "Đỏ",
  "#c62828": "Đỏ",
  "#1565c0": "Xanh dương",
  "#004d40": "Xanh đậm",
  "#1b5e20": "Xanh lá",
  "#37474f": "Xám xi măng",
  "#6d4c41": "Nâu ánh kim",
  "#90a4ae": "Xám",
};

function colorName(hex: string, index: number) {
  return COLOR_NAMES[hex.toLowerCase()] || `Màu ${index + 1}`;
}

type SeedColor = string | { hex: string; name?: string; imageUrl?: string };

type SeedProduct = {
  id: string;
  name: string;
  category: string;
  tag: string;
  badge: string;
  price: number;
  originalPrice: number;
  range: string;
  maxSpeed: string;
  battery: string;
  trunk: string;
  chargingTime: string;
  colors: SeedColor[];
  image: string;
  desc: string;
  highlights: string[];
  isBestseller: boolean;
  isStudent: boolean;
};

function normalizeColor(color: SeedColor, index: number) {
  if (typeof color === "string") {
    return { hex: color, name: colorName(color, index), imageUrl: null as string | null };
  }
  return {
    hex: color.hex,
    name: color.name || colorName(color.hex, index),
    imageUrl: color.imageUrl || null,
  };
}

const products: SeedProduct[] = [
  {
    id: "amio",
    name: "VinFast Amio",
    category: "hoc-sinh",
    tag: "Tiết kiệm nhất",
    badge: "Bán chạy",
    price: 11600000,
    originalPrice: 12500000,
    range: "65 km/lần sạc",
    maxSpeed: "45 km/h (Không cần bằng lái)",
    battery: "Ắc quy chì cao cấp / LFP",
    trunk: "14 Lít rộng rãi",
    chargingTime: "6 - 8 giờ",
    colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"],
    image: "/img/amio.webp",
    desc: "Thiết kế nhỏ gọn, trọng lượng nhẹ, yên thấp dễ kiểm soát. Đèn pha LED hiện đại, an toàn tuyệt đối cho học sinh, sinh viên và người lớn tuổi.",
    highlights: ["Không cần bằng lái A1", "Cốp 14L đựng vừa balo", "Phanh an toàn, giảm chấn thủy lực", "Bảo hành xe chính hãng lên tới 3 năm"],
    isBestseller: true,
    isStudent: true,
  },
  {
    id: "amio-s",
    name: "VinFast Amio S",
    category: "hoc-sinh",
    tag: "Phong cách",
    badge: "Mới 2025",
    price: 11600000,
    originalPrice: 12900000,
    range: "70 km/lần sạc",
    maxSpeed: "45 km/h",
    battery: "Ắc quy công nghệ mới",
    trunk: "14 Lít",
    chargingTime: "6 - 8 giờ",
    colors: ["#f5f5f5", "#fb8c00", "#1e88e5", "#37474f"],
    image: "/img/amio-s.webp",
    desc: "Phiên bản thể thao cá tính của dòng Amio với bộ tem năng động, hệ thống đèn định vị sắc nét, sàn để chân rộng rãi chống bắn bẩn vượt trội.",
    highlights: ["Bộ tem thể thao Gen Z", "Đồng hồ hiển thị sắc nét", "Sàn để chân siêu rộng", "Tiết kiệm chi phí vận hành chỉ 2.000đ/ngày"],
    isBestseller: false,
    isStudent: true,
  },
  {
    id: "amio-s2",
    name: "VinFast Amio S2",
    category: "hoc-sinh",
    tag: "Nâng cấp vượt trội",
    badge: "Hot",
    price: 12000000,
    originalPrice: 13200000,
    range: "75 km/lần sạc",
    maxSpeed: "45 km/h",
    battery: "Ắc quy mật độ năng lượng cao",
    trunk: "14 Lít",
    chargingTime: "6 - 7 giờ",
    colors: ["#263238", "#ffffff", "#00897b", "#d32f2f"],
    image: "/img/amio-s2.webp",
    desc: "Thế hệ thứ 2 nâng cấp toàn diện về giảm xóc kép êm ái, bộ phanh cơ trợ lực nhạy bén và đèn LED Projector siêu sáng trong đêm.",
    highlights: ["Đèn chiếu sáng Projector bi cầu", "Giảm chấn thủy lực cao cấp", "Vận hành êm ái trên dốc cao", "Kháng nước tiêu chuẩn IP67"],
    isBestseller: true,
    isStudent: true,
  },
  {
    id: "flazz-max",
    name: "VinFast Flazz Max",
    category: "hoc-sinh",
    tag: "Bật chất thể thao",
    badge: "Mới ra mắt",
    price: 12500000,
    originalPrice: 13900000,
    range: "70 km/lần sạc",
    maxSpeed: "45 km/h",
    battery: "Ắc quy thế hệ mới",
    trunk: "14 Lít",
    chargingTime: "6 - 8 giờ",
    colors: ["#0288d1", "#212121", "#ffffff", "#f4511e"],
    image: "/img/flazz-max.webp",
    desc: "Thiết kế góc cạnh cá tính, phong cách street-sport đầy năng lượng dành riêng cho bạn trẻ yêu thích sự đột phá và khác biệt.",
    highlights: ["Khung xe tiêu chuẩn châu Âu", "Màn hình LED sắc nét", "Lốp không săm bám đường", "Tải trọng tới 130kg thoải mái 2 người"],
    isBestseller: false,
    isStudent: true,
  },
  {
    id: "zgoo",
    name: "VinFast ZGoo",
    category: "hoc-sinh",
    tag: "Sành điệu đường phố",
    badge: "Bán chạy",
    price: 13300000,
    originalPrice: 14500000,
    range: "75 km/lần sạc",
    maxSpeed: "45 km/h",
    battery: "Ắc quy công suất cao",
    trunk: "14 Lít",
    chargingTime: "6 - 8 giờ",
    colors: ["#f5f5f5", "#37474f", "#e91e63", "#00bcd4"],
    image: "/img/zgoo.webp",
    desc: "Đường nét tối giản hiện đại chuẩn phong cách sống xanh đô thị. Cụm đèn projector tinh xảo, đồng hồ LED màu trực quan sống động.",
    highlights: ["Màn hình đồng hồ kỹ thuật số HMI LED Color", "Cốp rộng 14L tiện ích", "Vị trí gác chân sau tách rời êm ái", "Bảo hành 3 năm uy tín"],
    isBestseller: true,
    isStudent: true,
  },
  {
    id: "flazz",
    name: "VinFast Flazz",
    category: "hoc-sinh",
    tag: "Bền bỉ đa năng",
    badge: "Yêu thích",
    price: 14200000,
    originalPrice: 15500000,
    range: "80 km/lần sạc",
    maxSpeed: "45 km/h",
    battery: "Ắc quy công nghệ mới",
    trunk: "14 Lít",
    chargingTime: "6 - 8 giờ",
    colors: ["#ffffff", "#1e88e5", "#212121", "#e53935"],
    image: "/img/flazz.webp",
    desc: "Trang bị màn hình HMI LED màu chống chói, cốp 14L, phanh cơ trước sau an toàn, lướt êm trên mọi cung đường trường học hay dạo phố.",
    highlights: ["Không cần bằng lái A1", "Khung thép chịu lực", "Lốp không săm", "Chi phí sử dụng thấp"],
    isBestseller: false,
    isStudent: true,
  },
  {
    id: "evo-lite",
    name: "VinFast Evo Lite",
    category: "hoc-sinh",
    tag: "Pin LFP khủng",
    badge: "Bán chạy",
    price: 14300000,
    originalPrice: 15900000,
    range: "205 km/lần sạc",
    maxSpeed: "49 km/h",
    battery: "Pin LFP độc quyền",
    trunk: "22 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"],
    image: "/img/evo-lite.webp",
    desc: "Vua xe máy điện học sinh với tầm hoạt động kỷ lục 205 km chỉ với 1 lần sạc. Công nghệ pin LFP siêu an toàn, cốp 22L chứa 2 mũ bảo hiểm.",
    highlights: ["Pin LFP bảo hành dài hạn", "Quãng đường 205 km", "Cốp 22L rộng", "An toàn cho học sinh"],
    isBestseller: true,
    isStudent: true,
  },
  {
    id: "evo-neo",
    name: "VinFast Evo Neo",
    category: "pho-thong",
    tag: "Phong cách mới",
    badge: "Bán chạy",
    price: 17800000,
    originalPrice: 18900000,
    range: "160 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#ffffff", "#263238", "#1565c0", "#c62828"],
    image: "/img/evo-neo.webp",
    desc: "Thiết kế thanh lịch đậm chất châu Âu, khả năng tăng tốc mượt mà, lướt êm ái trên phố. Tùy chọn mua xe kèm pin hoặc thuê pin linh hoạt.",
    highlights: ["Thiết kế châu Âu", "Tăng tốc mượt", "Pin LFP an toàn", "Phù hợp đi làm hàng ngày"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "evo",
    name: "VinFast Evo",
    category: "pho-thong",
    tag: "Quốc dân",
    badge: "Quốc dân",
    price: 18800000,
    originalPrice: 19900000,
    range: "160 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"],
    image: "/img/evo.webp",
    desc: "Mẫu xe quốc dân được tin dùng hàng đầu tại Việt Nam. Tốc độ tối đa 70 km/h mạnh mẽ, leo dốc hầm chung cư dễ dàng với động cơ Inhub 2.450W.",
    highlights: ["Động cơ 2.450W", "Leo dốc tốt", "Pin LFP", "Chi phí vận hành thấp"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "evo-grand-lite",
    name: "VinFast Evo Grand Lite",
    category: "pho-thong",
    tag: "Vận hành bền bỉ · Chinh phục mọi hành trình",
    badge: "02 Pin",
    price: 16500000,
    originalPrice: 18900000,
    range: "~198 km/lần sạc (2 pin)",
    maxSpeed: "48 km/h",
    battery: "1,2 kWh LFP (tùy chọn thêm pin phụ 2,4 kWh)",
    trunk: "35 Lít",
    chargingTime: "Theo điều kiện sử dụng",
    colors: [
      { hex: "#9c27b0", name: "Tím", imageUrl: "/img/colors/evo-grand-lite-tim.webp" },
      { hex: "#f5f5f5", name: "Trắng Ngọc Trai", imageUrl: "/img/colors/evo-grand-lite-trang.webp" },
      { hex: "#000000", name: "Đen", imageUrl: "/img/colors/evo-grand-lite-den.webp" },
    ],
    image: "/img/evo-grand-lite.webp",
    desc: "Evo Grand Lite sở hữu phong cách trẻ trung, hiện đại và tùy chọn nâng cấp 02 pin — quãng đường lên tới khoảng 198 km mỗi lần sạc, phù hợp di chuyển đô thị hàng ngày.",
    highlights: ["Nâng cấp 02 pin", "~198 km/lần sạc", "Chống nước IP67", "Cốp 35L"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "drgnfly",
    name: "VinFast VF DrgnFly",
    category: "pho-thong",
    tag: "Xe đạp điện thể thao thông minh",
    badge: "Xe đạp điện",
    price: 18690000,
    originalPrice: 18690000,
    range: "Lên tới 110 km (trợ lực)",
    maxSpeed: "Theo cấu hình trợ lực",
    battery: "Lithium Ion 640 Wh tháo rời",
    trunk: "—",
    chargingTime: "~5 giờ (sạc 160W)",
    colors: [{ hex: "#000000", name: "Đen bóng", imageUrl: "/img/drgnfly.webp" }],
    image: "/img/drgnfly.webp",
    desc: "VF DrgnFly là xe đạp điện thể thao với cảm biến mô-men xoắn, pin Lithium tháo rời và trải nghiệm trợ lực thông minh — lựa chọn xanh cho di chuyển đô thị linh hoạt.",
    highlights: ["Công suất 250W", "Pin tháo rời 640 Wh", "Cảm biến mô-men xoắn", "Quãng đường trợ lực tới 110 km"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "evo-grand",
    name: "VinFast Evo Grand",
    category: "pho-thong",
    tag: "Chinh phục mọi nẻo đường",
    badge: "Mới",
    price: 22500000,
    originalPrice: 23900000,
    range: "180 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#ffffff", "#0d47a1", "#212121", "#b71c1c"],
    image: "/img/evo-grand.webp",
    desc: "Nâng tầm dòng Evo với diện mạo thể thao hiện đại, vành đúc hợp kim cứng cáp, phanh đĩa trước an toàn và yên xe công thái học cao cấp.",
    highlights: ["Vành đúc hợp kim", "Phanh đĩa trước", "Yên công thái học", "Thiết kế thể thao"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "evo-grand-ii",
    name: "VinFast Evo Grand II",
    category: "pho-thong",
    tag: "Tinh tế & Tiện lợi",
    badge: "Mới 2025",
    price: 25900000,
    originalPrice: 27900000,
    range: "200 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 6 giờ",
    colors: ["#c62828", "#ffffff", "#212121", "#1565c0"],
    image: "/img/evo-grand-ii.webp",
    desc: "Bản nâng cấp toàn diện: đèn demi daylight chữ V đặc trưng, cụm đồng hồ thông minh kết nối e-Scooter app quản lý qua smartphone.",
    highlights: ["Đèn demi chữ V", "Kết nối smartphone", "Tiện nghi vượt trội", "Thiết kế tinh tế"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "evo-grand-premia",
    name: "VinFast Evo Grand Premia",
    category: "pho-thong",
    tag: "Đẳng cấp tiện nghi",
    badge: "Mới",
    price: 27900000,
    originalPrice: 29900000,
    range: "210 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 6 giờ",
    colors: ["#212121", "#ffffff", "#0d47a1", "#b71c1c"],
    image: "/img/evo-grand-premia.webp",
    desc: "Phiên bản Premia sở hữu động cơ công suất cực đại 3.000W bốc khỏe, lướt êm ái trên cao tốc đô thị cùng chìa khóa Smartkey thông minh.",
    highlights: ["Động cơ 3.000W", "Smartkey", "Tiện nghi cao cấp", "Quãng đường dài"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "evo-grand-limited",
    name: "VinFast Evo Grand Limited",
    category: "pho-thong",
    tag: "Phiên bản giới hạn",
    badge: "Limited",
    price: 29900000,
    originalPrice: 31900000,
    range: "220 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 6 giờ",
    colors: ["#263238", "#b0bec5", "#ffffff", "#bf360c"],
    image: "/img/evo-grand-limited.webp",
    desc: "Màu sơn đặc biệt ánh kim phối tương phản sang trọng, logo dập nổi độc quyền và phụ kiện cao cấp đi kèm khẳng định chất riêng của chủ nhân.",
    highlights: ["Sơn ánh kim đặc biệt", "Logo dập nổi", "Phụ kiện cao cấp", "Phiên bản giới hạn"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "feliz-ii",
    name: "VinFast Feliz II",
    category: "trung-cap",
    tag: "Phong cách sành điệu",
    badge: "Thời trang",
    price: 23000000,
    originalPrice: 24900000,
    range: "180 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "25 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#ffffff", "#ad1457", "#212121", "#1565c0"],
    image: "/img/feliz-ii.webp",
    desc: "Thiết kế thanh lịch, dáng xe đầm chắc kiểu Ý. Khoang cốp siêu khủng 25L đáp ứng mọi nhu cầu mua sắm và đồ dùng công sở.",
    highlights: ["Cốp 25L", "Phong cách Ý", "Pin LFP", "Phù hợp công sở"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "feliz-2025",
    name: "VinFast Feliz 2025",
    category: "trung-cap",
    tag: "Đỉnh cao đô thị",
    badge: "3.000W",
    price: 26000000,
    originalPrice: 27900000,
    range: "190 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP",
    trunk: "25 Lít",
    chargingTime: "5 - 6 giờ",
    colors: ["#ffffff", "#c62828", "#0d47a1", "#212121"],
    image: "/img/feliz.webp",
    desc: "Bản nâng cấp 2025 hoàn toàn mới: động cơ 3.000W siêu êm, phanh đĩa CBS an toàn, đèn full LED Projector cực sang và màn hình LCD hiện đại.",
    highlights: ["Động cơ 3.000W", "Phanh CBS", "Đèn LED Projector", "Cốp 25L"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "feliz-2027",
    name: "VinFast Feliz 2027",
    category: "trung-cap",
    tag: "Thêm phong cách, thêm bền bỉ",
    badge: "Mới 2027",
    price: 26900000,
    originalPrice: 27900000,
    range: "~262 km/lần sạc (2 pin)",
    maxSpeed: "70 km/h",
    battery: "2,4 kWh LFP (tùy chọn thêm 1 pin 2,4 kWh)",
    trunk: "Cốp rộng",
    chargingTime: "Theo điều kiện sử dụng",
    colors: [
      { hex: "#f5f5f5", name: "Trắng ngọc trai", imageUrl: "/img/feliz-2027.webp" },
      { hex: "#90a4ae", name: "Xám xi măng" },
      { hex: "#455a64", name: "Xanh cẩm thạch" },
      { hex: "#000000", name: "Đen bóng" },
    ],
    image: "/img/feliz-2027.webp",
    desc: "Feliz 2027 kế thừa thiết kế thanh lịch đậm chất đô thị, hỗ trợ nâng cấp 02 pin với quãng đường lên tới khoảng 262 km, kèm số lùi và khởi hành ngang dốc.",
    highlights: ["~262 km/lần sạc", "02 chế độ Eco & Sport", "Số lùi", "Khởi hành ngang dốc"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "kyo",
    name: "VinFast Kyo",
    category: "trung-cap",
    tag: "Linh hoạt đô thị",
    badge: "Mới ra mắt",
    price: 30000000,
    originalPrice: 31900000,
    range: "180 km/lần sạc",
    maxSpeed: "70 km/h",
    battery: "Pin LFP tháo lắp",
    trunk: "20 Lít",
    chargingTime: "4 - 6 giờ",
    colors: ["#ffffff", "#00695c", "#212121", "#e65100"],
    image: "/img/kyo.webp",
    desc: "Mẫu xe đô thị thế hệ mới với phong cách thời trang sắc sảo. Hỗ trợ hệ sinh thái trạm đổi pin / sạc siêu nhanh của VinFast trên toàn quốc.",
    highlights: ["Pin tháo lắp", "Thời trang đô thị", "Hệ sinh thái đổi pin", "Di chuyển linh hoạt"],
    isBestseller: false,
    isStudent: false,
  },
  {
    id: "rasad",
    name: "VinFast Rasad",
    category: "cao-cap",
    tag: "Khai phóng bản lĩnh · Làm chủ hành trình",
    badge: "Mới ra mắt",
    price: 78900000,
    originalPrice: 78900000,
    range: "160 km/lần sạc",
    maxSpeed: "100 km/h",
    battery: "2 pin 2,3 kWh LFP (4,6 kWh)",
    trunk: "45 Lít",
    chargingTime: "Theo điều kiện sử dụng",
    colors: [
      { hex: "#000000", name: "Đen bóng", imageUrl: "/img/colors/rasad-den-bong.webp" },
      { hex: "#455a64", name: "Xanh cẩm thạch" },
      { hex: "#f5f5f5", name: "Trắng sữa" },
      { hex: "#6d4c41", name: "Nâu titanium" },
    ],
    image: "/img/rasad.webp",
    desc: "VinFast Rasad là maxi-scooter điện cao cấp với thiết kế thể thao mạnh mẽ, động cơ center tối đa 7.500W, ABS 2 kênh, màn hình TFT 7 inch và cốp rộng 45 lít.",
    highlights: ["Công suất tối đa 7.500W", "ABS 2 kênh", "TFT 7 inch", "Cốp 45L · Smartkey"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "sadie",
    name: "VinFast Sadie",
    category: "cao-cap",
    tag: "Chuẩn mực thanh lịch mới",
    badge: "Mới ra mắt",
    price: 59900000,
    originalPrice: 59900000,
    range: "160 km/lần sạc",
    maxSpeed: "100 km/h",
    battery: "2 pin 2,3 kWh LFP (4,6 kWh)",
    trunk: "30 Lít",
    chargingTime: "Theo điều kiện sử dụng",
    colors: [
      { hex: "#000000", name: "Đen bóng", imageUrl: "/img/sadie.webp" },
      { hex: "#90a4ae", name: "Xám xi măng" },
      { hex: "#455a64", name: "Xanh cẩm thạch" },
      { hex: "#f5f5f5", name: "Trắng sữa" },
      { hex: "#b71c1c", name: "Đỏ tươi" },
      { hex: "#6d4c41", name: "Nâu titanium" },
    ],
    image: "/img/sadie.webp",
    desc: "VinFast Sadie mang thiết kế tân cổ điển thanh lịch, đèn pha LED Projector hình kim cương, màn hình TFT 5 inch, ABS 2 kênh và cốp 30 lít — chuẩn cao cấp cho trải nghiệm đô thị tinh tế.",
    highlights: ["Công suất tối đa 7.500W", "ABS 2 kênh", "TFT 5 inch", "Cốp 30L · Smartkey"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "verox",
    name: "VinFast Vero X 2025",
    category: "cao-cap",
    tag: "Đột phá 02 Pin",
    badge: "02 Pin LFP",
    price: 34900000,
    originalPrice: 36900000,
    range: "260 km/lần sạc",
    maxSpeed: "80 km/h",
    battery: "02 Pin LFP",
    trunk: "22 Lít",
    chargingTime: "5 - 7 giờ",
    colors: ["#212121", "#ffffff", "#0d47a1", "#b71c1c"],
    image: "/img/vero-x.webp",
    desc: "Siêu phẩm xe máy điện 02 Pin LFP đột phá. Tầm hoạt động kỷ lục 260 km, xóa tan mọi nỗi lo hết pin trên hành trình liên tỉnh hay đi tour cuối tuần.",
    highlights: ["02 Pin LFP", "260 km/lần sạc", "Cao cấp", "Đi liên tỉnh yên tâm"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "viper",
    name: "VinFast Viper",
    category: "cao-cap",
    tag: "Bản lĩnh tiên phong",
    badge: "90 km/h",
    price: 35000000,
    originalPrice: 37900000,
    range: "180 km/lần sạc",
    maxSpeed: "90 km/h",
    battery: "Pin LFP thể thao",
    trunk: "18 Lít",
    chargingTime: "4 - 6 giờ",
    colors: ["#212121", "#b71c1c", "#ffffff", "#1565c0"],
    image: "/img/viper.webp",
    desc: "Cỗ máy tốc độ với thiết kế hầm hố chuẩn mô tô thể thao. Công suất cực đại lên tới 4.000W bứt tốc từ 0 - 50 km/h chỉ trong chớp mắt.",
    highlights: ["Tốc độ 90 km/h", "Công suất 4.000W", "Thiết kế thể thao", "Bứt tốc mạnh"],
    isBestseller: true,
    isStudent: false,
  },
  {
    id: "kinet",
    name: "VinFast Kinet",
    category: "cao-cap",
    tag: "Uy lực mạnh mẽ · Dẫn đầu phố thị",
    badge: "Xe máy điện đổi pin",
    price: 40000000,
    originalPrice: 42900000,
    range: "~145 km/lần sạc",
    maxSpeed: "~90 km/h",
    battery: "2 x 1,5 kWh LFP",
    trunk: "22L",
    chargingTime: "~9 giờ (0-100%)",
    colors: [
      { hex: "#b71c1c", name: "Đỏ Đen", imageUrl: "/img/colors/kinet-red.webp" },
      { hex: "#37474f", name: "Xám Xi Măng", imageUrl: "/img/colors/kinet-gray.webp" },
      { hex: "#f5f5f5", name: "Trắng Ngọc Trai", imageUrl: "/img/colors/kinet-white.webp" },
      { hex: "#000000", name: "Đen Bóng", imageUrl: "/img/colors/kinet-black.webp" },
      { hex: "#6d4c41", name: "Nâu Ánh Kim", imageUrl: "/img/colors/kinet-brown.webp" },
    ],
    image: "/img/colors/kinet-red.webp",
    desc: "Với thiết kế thể thao cá tính, công nghệ thông minh và quãng đường vận hành lên tới 145 km mỗi lần sạc, VinFast Kinet là người bạn đồng hành lý tưởng trên mọi hành trình đô thị.",
    highlights: ["Hiệu năng bứt tốc", "Công nghệ thông minh", "Thiết kế thể thao", "Bền bỉ mọi hành trình"],
    isBestseller: false,
    isStudent: false,
  },
];

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@congnghexanh.vn";
  const password = process.env.ADMIN_PASSWORD || "Admin@123456";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, name: "Quản trị viên" },
    create: {
      email,
      name: "Quản trị viên",
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const [index, item] of products.entries()) {
    const shortName = item.name.replace(/^VinFast\s+/i, "");
    const baseData = {
      name: item.name,
      shortName,
      category: item.category,
      tagline: item.tag,
      badge: item.badge,
      price: item.price,
      originalPrice: item.originalPrice,
      rangeKm: item.range,
      maxSpeed: item.maxSpeed,
      battery: item.battery,
      trunk: item.trunk,
      chargingTime: item.chargingTime,
      description: item.desc,
      highlights: JSON.stringify(item.highlights),
      isBestseller: item.isBestseller,
      isNew: /mới/i.test(item.badge),
      isFeatured: item.isBestseller || item.category === "cao-cap",
      sortOrder: index,
      status: "ACTIVE",
    };
    const specs = [
      { label: "Tầm hoạt động", value: item.range, groupName: "Pin & Sạc", sortOrder: 0 },
      { label: "Tốc độ tối đa", value: item.maxSpeed, groupName: "Pin & Sạc", sortOrder: 1 },
      { label: "Pin", value: item.battery, groupName: "Pin & Sạc", sortOrder: 2 },
      { label: "Thời gian sạc", value: item.chargingTime, groupName: "Pin & Sạc", sortOrder: 3 },
      { label: "Dung tích cốp", value: item.trunk, groupName: "Kích thước", sortOrder: 4 },
      { label: "Công nghệ nổi bật", value: item.badge, groupName: "Công nghệ trang bị", sortOrder: 5 },
    ];

    const product = await prisma.product.upsert({
      where: { slug: item.id },
      update: baseData,
      create: {
        slug: item.id,
        ...baseData,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productColor.deleteMany({ where: { productId: product.id } });
    await prisma.productSpec.deleteMany({ where: { productId: product.id } });

    const variantColors = colorVariants[item.id];
    const colors =
      variantColors?.map((color) => ({
        hex: color.hex,
        name: color.name,
        imageUrl: color.imageUrl,
      })) ||
      item.colors.map((color, colorIndex) => normalizeColor(color, colorIndex));

    const primaryImage = colors.find((color) => color.imageUrl)?.imageUrl || item.image;

    await prisma.productImage.create({
      data: {
        productId: product.id,
        url: primaryImage,
        alt: item.name,
        isPrimary: true,
        sortOrder: 0,
      },
    });
    await prisma.productColor.createMany({
      data: colors.map((color, colorIndex) => ({
        productId: product.id,
        name: color.name,
        hex: color.hex,
        imageUrl: color.imageUrl,
        sortOrder: colorIndex,
      })),
    });
    await prisma.productSpec.createMany({
      data: specs.map((spec) => ({ ...spec, productId: product.id })),
    });
  }

  await prisma.banner.deleteMany();
  await prisma.banner.create({
    data: {
      title: "Lên đời xe điện — Chọn xe, chọn VinFast",
      subtitle: "Ưu đãi đến 6 triệu đồng · Bảo hành pin 8 năm · Trả góp linh hoạt",
      imageDesktop: "/img/hero-desktop.webp",
      imageMobile: "/img/hero-mobile.webp",
      ctaLabel: "Khám phá sản phẩm",
      ctaHref: "/xe-may-dien",
      sortOrder: 0,
      isActive: true,
    },
  });

  await prisma.promotion.upsert({
    where: { slug: "uu-dai-den-6-trieu" },
    update: {},
    create: {
      title: "Ưu đãi đến 6 triệu đồng",
      slug: "uu-dai-den-6-trieu",
      summary: "Chương trình ưu đãi tiền mặt khi mua xe máy điện VinFast tại đại lý Công Nghệ Xanh.",
      content:
        "Khách hàng mua xe máy điện VinFast tại VinFast Công Nghệ Xanh có thể nhận ưu đãi tiền mặt tùy dòng xe. Điều kiện áp dụng theo chính sách từng thời điểm. Vui lòng liên hệ hotline để được tư vấn chi tiết.",
      discountNote: "Đến 6.000.000đ",
      isActive: true,
    },
  });

  await prisma.showroom.deleteMany();
  await prisma.showroom.createMany({
    data: [
      {
        name: "Showroom VinFast Công Nghệ Xanh",
        address: "Liên hệ hotline để được hướng dẫn showroom gần nhất",
        city: "TP. Hồ Chí Minh",
        phone: "0979982262",
        hours: "8:00 - 20:00 (Thứ 2 - Chủ nhật)",
        sortOrder: 0,
        isActive: true,
      },
      {
        name: "Điểm tư vấn Hà Nội",
        address: "Liên hệ hotline để được hướng dẫn điểm bán gần nhất",
        city: "Hà Nội",
        phone: "0979982262",
        hours: "8:00 - 20:00 (Thứ 2 - Chủ nhật)",
        sortOrder: 1,
        isActive: true,
      },
    ],
  });

  await prisma.article.upsert({
    where: { slug: "huong-dan-chon-xe-may-dien" },
    update: {},
    create: {
      title: "Hướng dẫn chọn xe máy điện VinFast phù hợp nhu cầu",
      slug: "huong-dan-chon-xe-may-dien",
      excerpt: "Gợi ý chọn phân khúc học sinh, phổ thông, trung cấp hoặc cao cấp theo ngân sách và quãng đường di chuyển mỗi ngày.",
      content:
        "Khi chọn xe máy điện VinFast, hãy bắt đầu từ nhu cầu di chuyển mỗi ngày, ngân sách và tiện ích cốp/pin. Dòng học sinh phù hợp quãng đường ngắn; Evo series cân bằng giá và tầm hoạt động; Feliz/Kyo hướng công sở; Vero X, Viper, Kinet dành cho khách cần hiệu suất và công nghệ cao cấp. Liên hệ VinFast Công Nghệ Xanh để được tư vấn và đăng ký lái thử.",
      category: "Kinh nghiệm",
      published: true,
      publishedAt: new Date(),
      coverUrl: "/img/evo-grand-ii.webp",
    },
  });

  console.log("Seed completed.");
  console.log(`Admin: ${email} / ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
