export const siteText = {
  en: {
    navTool: "Black-Scholes Calculator",
    meta: {
      homeTitle: "Free Quant Finance Tools & Option Pricing Calculators",
      homeDesc:
        "Free quantitative finance tools in English and Vietnamese: Black-Scholes option calculator, Greeks, implied volatility and payoff diagrams.",
      bsTitle: "Black-Scholes Option Calculator: Price, Greeks & Implied Volatility",
      bsDesc:
        "Free Black-Scholes-Merton calculator for European call and put options. Compute prices, Delta, Gamma, Vega, Theta, Rho, implied volatility and payoff curves.",
    },
    hero: {
      badge: "Free · Bilingual · No sign-up",
      title: "Quant finance tools, explained clearly",
      sub: "Price options, understand the Greeks and learn the math behind them. Every tool comes with a plain-language explanation, in English and Vietnamese.",
      cta: "Open the Black-Scholes calculator",
      ctaNote: "Runs in your browser. Nothing is sent to a server.",
    },
    featuresTitle: "What you can do here",
    features: [
      {
        title: "Option pricing",
        desc: "European call and put prices from the Black-Scholes-Merton model, with dividend yield and put-call parity check.",
      },
      {
        title: "Greeks",
        desc: "Delta, Gamma, Vega, Theta and Rho side by side for calls and puts, each with a one-line interpretation.",
      },
      {
        title: "Implied volatility",
        desc: "Enter a market price and solve for the volatility it implies (Newton-Raphson with a bisection fallback).",
      },
      {
        title: "Payoff diagrams",
        desc: "See profit and loss at expiry against the theoretical value today, and hover to read exact values.",
      },
    ],
    soonTitle: "Coming next",
    soon: [
      "Kelly criterion and Monte Carlo simulator",
      "Quant interview problem sets with worked solutions",
      "Newsletter with one new problem every week",
    ],
    footer: {
      tagline: "Quantitative finance tools and exercises for students.",
      disclaimer:
        "For educational purposes only. Nothing on this site is investment advice or a recommendation to buy or sell any security.",
      tools: "Tools",
    },
  },
  vi: {
    navTool: "Máy tính Black-Scholes",
    meta: {
      homeTitle: "Công cụ tài chính định lượng miễn phí & máy tính định giá quyền chọn",
      homeDesc:
        "Công cụ tài chính định lượng miễn phí bằng tiếng Việt và tiếng Anh: máy tính Black-Scholes, chỉ số Greeks, độ biến động hàm ý (IV) và biểu đồ lợi nhuận.",
      bsTitle: "Máy tính Black-Scholes: giá quyền chọn, Greeks & độ biến động hàm ý",
      bsDesc:
        "Máy tính Black-Scholes-Merton miễn phí cho quyền chọn mua (Call) và quyền chọn bán (Put) kiểu Châu Âu. Tính giá, Delta, Gamma, Vega, Theta, Rho, IV và biểu đồ payoff.",
    },
    hero: {
      badge: "Miễn phí · Song ngữ · Không cần đăng ký",
      title: "Công cụ tài chính định lượng, giải thích dễ hiểu",
      sub: "Định giá quyền chọn, hiểu các chỉ số Greeks và nắm toán học phía sau. Mỗi công cụ đều có phần giải thích bằng ngôn ngữ đơn giản, bằng tiếng Việt và tiếng Anh.",
      cta: "Mở máy tính Black-Scholes",
      ctaNote: "Chạy ngay trên trình duyệt của bạn, không gửi dữ liệu lên máy chủ.",
    },
    featuresTitle: "Bạn có thể làm gì ở đây",
    features: [
      {
        title: "Định giá quyền chọn",
        desc: "Giá Call và Put kiểu Châu Âu theo mô hình Black-Scholes-Merton, có tỷ suất cổ tức và kiểm tra put-call parity.",
      },
      {
        title: "Chỉ số Greeks",
        desc: "Delta, Gamma, Vega, Theta, Rho của Call và Put đặt cạnh nhau, mỗi chỉ số kèm một dòng giải thích ý nghĩa.",
      },
      {
        title: "Độ biến động hàm ý (IV)",
        desc: "Nhập giá thị trường để tìm ngược độ biến động tương ứng (Newton-Raphson, dự phòng bằng bisection).",
      },
      {
        title: "Biểu đồ lợi nhuận",
        desc: "Xem lãi/lỗ khi đáo hạn so với giá trị lý thuyết hiện tại, rê chuột để đọc giá trị chính xác.",
      },
    ],
    soonTitle: "Sắp ra mắt",
    soon: [
      "Máy tính Kelly và mô phỏng Monte Carlo",
      "Bộ bài tập phỏng vấn quant có lời giải chi tiết",
      "Bản tin mỗi tuần một bài tập mới",
    ],
    footer: {
      tagline: "Công cụ và bài tập tài chính định lượng dành cho sinh viên.",
      disclaimer:
        "Chỉ phục vụ mục đích giáo dục. Nội dung trên trang không phải tư vấn đầu tư hay khuyến nghị mua bán bất kỳ chứng khoán nào.",
      tools: "Công cụ",
    },
  },
} as const;
