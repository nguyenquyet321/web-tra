 tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            roboto: ["Roboto", "sans-serif"],
          },
        }
      }
    }
     AOS.init({
            duration: 700,   // thời gian hiệu ứng (ms)
            offset: 100,      // khoảng cách bắt đầu chạy hiệu ứng
            once: true,       // chỉ chạy 1 lần khi cuộn
            easing: 'ease-in-out',
        });