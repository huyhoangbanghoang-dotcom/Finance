// Nội dung giải thích hiển thị bên dưới công cụ Black-Scholes.
// Đây là bản khởi đầu; hãy mở rộng dần (ví dụ thêm ví dụ số, hình minh họa).
export const bsArticle = {
  en: {
    title: "How the Black-Scholes model works",
    sections: [
      {
        h: "What the model does",
        p: [
          "The Black-Scholes-Merton model gives a theoretical price for a European option, which can only be exercised at expiry. It assumes the underlying price follows a geometric Brownian motion with constant volatility and a constant risk-free rate, and that trading has no costs.",
        ],
      },
      {
        h: "The formula",
        p: [
          "With spot S, strike K, time to maturity T in years, risk-free rate r, dividend yield q and volatility σ, the model defines two quantities and then the prices:",
        ],
        code: [
          "d1 = [ ln(S/K) + (r - q + σ²/2) · T ] / (σ · √T)",
          "d2 = d1 - σ · √T",
          "Call = S · e^(-qT) · N(d1) - K · e^(-rT) · N(d2)",
          "Put  = K · e^(-rT) · N(-d2) - S · e^(-qT) · N(-d1)",
        ],
        after:
          "N(x) is the standard normal cumulative distribution function. Call and put prices always satisfy put-call parity: Call - Put = S·e^(-qT) - K·e^(-rT). The calculator checks this for you.",
      },
      {
        h: "How to use the calculator",
        p: [
          "Enter the spot price, strike, days to maturity, volatility, risk-free rate and dividend yield, or load one of the quick scenarios. Prices, Greeks and the payoff chart update instantly. To find implied volatility, type an observed market price into the solver and press Apply IV to Model.",
        ],
      },
      {
        h: "What the Greeks tell you",
        p: [
          "Delta is how much the option price moves when the underlying moves by 1. Gamma is how fast Delta itself changes. Vega is the price change for a 1 percentage point rise in volatility. Theta is the value lost per day as time passes. Rho is the price change for a 1 percentage point rise in the interest rate.",
        ],
      },
      {
        h: "Limits of the model",
        p: [
          "Real markets show a volatility smile, jumps and transaction costs, none of which the model captures, and it does not price American options that can be exercised early. Treat the output as a theoretical benchmark, not a trading signal.",
        ],
      },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What is implied volatility?",
        a: "It is the volatility that, when put into the model, reproduces the option's observed market price. It is a way of reading the market's expectation of future movement.",
      },
      {
        q: "Why do call and put share the same Gamma and Vega?",
        a: "Because of put-call parity: the two prices differ by a term that does not depend on volatility, and Gamma and Vega measure curvature and volatility sensitivity.",
      },
      {
        q: "Is this investment advice?",
        a: "No. The tool is for education only and gives theoretical values under strong assumptions.",
      },
    ],
  },
  vi: {
    title: "Mô hình Black-Scholes hoạt động như thế nào",
    sections: [
      {
        h: "Mô hình này làm gì",
        p: [
          "Mô hình Black-Scholes-Merton cho giá lý thuyết của quyền chọn kiểu Châu Âu, tức là chỉ được thực hiện vào ngày đáo hạn. Mô hình giả định giá tài sản cơ sở theo chuyển động Brown hình học với độ biến động và lãi suất phi rủi ro không đổi, và giao dịch không tốn chi phí.",
        ],
      },
      {
        h: "Công thức",
        p: [
          "Với giá hiện tại S, giá thực hiện K, thời gian đến đáo hạn T (tính theo năm), lãi suất phi rủi ro r, tỷ suất cổ tức q và độ biến động σ, ta tính hai đại lượng d1, d2 rồi suy ra giá:",
        ],
        code: [
          "d1 = [ ln(S/K) + (r - q + σ²/2) · T ] / (σ · √T)",
          "d2 = d1 - σ · √T",
          "Call = S · e^(-qT) · N(d1) - K · e^(-rT) · N(d2)",
          "Put  = K · e^(-rT) · N(-d2) - S · e^(-qT) · N(-d1)",
        ],
        after:
          "N(x) là hàm phân phối tích lũy của phân phối chuẩn. Giá Call và Put luôn thỏa put-call parity: Call - Put = S·e^(-qT) - K·e^(-rT). Máy tính sẽ tự kiểm tra điều này.",
      },
      {
        h: "Cách dùng máy tính",
        p: [
          "Nhập giá hiện tại, giá thực hiện, số ngày đáo hạn, độ biến động, lãi suất và tỷ suất cổ tức, hoặc bấm một kịch bản mẫu. Giá, Greeks và biểu đồ payoff cập nhật ngay. Để tìm độ biến động hàm ý (IV), nhập giá quyền chọn trên thị trường vào bộ giải rồi bấm Áp dụng IV vào mô hình.",
        ],
      },
      {
        h: "Các chỉ số Greeks cho biết điều gì",
        p: [
          "Delta là mức thay đổi giá quyền chọn khi giá cơ sở đổi 1 đơn vị. Gamma là tốc độ thay đổi của chính Delta. Vega là mức thay đổi giá khi độ biến động tăng 1 điểm phần trăm. Theta là giá trị mất đi mỗi ngày do thời gian trôi qua. Rho là mức thay đổi giá khi lãi suất tăng 1 điểm phần trăm.",
        ],
      },
      {
        h: "Giới hạn của mô hình",
        p: [
          "Thị trường thật có nụ cười biến động (volatility smile), bước nhảy giá và chi phí giao dịch mà mô hình không mô tả được, và mô hình cũng không định giá quyền chọn kiểu Mỹ có thể thực hiện sớm. Hãy xem kết quả là mốc tham chiếu lý thuyết, không phải tín hiệu giao dịch.",
        ],
      },
    ],
    faqTitle: "Câu hỏi thường gặp",
    faq: [
      {
        q: "Độ biến động hàm ý (IV) là gì?",
        a: "Là độ biến động mà khi đưa vào mô hình sẽ cho đúng giá quyền chọn đang giao dịch trên thị trường. Đây là cách đọc kỳ vọng của thị trường về mức dao động trong tương lai.",
      },
      {
        q: "Vì sao Call và Put có cùng Gamma và Vega?",
        a: "Do put-call parity: giá hai loại chỉ khác nhau một số hạng không phụ thuộc vào độ biến động, còn Gamma và Vega đo độ cong và độ nhạy với biến động.",
      },
      {
        q: "Đây có phải lời khuyên đầu tư không?",
        a: "Không. Công cụ chỉ phục vụ giáo dục và cho giá trị lý thuyết dựa trên các giả định khá mạnh.",
      },
    ],
  },
} as const;
