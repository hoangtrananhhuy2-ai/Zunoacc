import { Product, BlogPost, Review } from './types';

export const CATEGORIES = [
  { id: 'entertainment', name: 'Giải Trí', description: 'Phim, Nhạc & Vui chơi', icon: 'Play' },
  { id: 'work', name: 'Làm Việc & Học Tập', description: 'Văn phòng & Thiết kế', icon: 'Briefcase' },
  { id: 'ai', name: 'Công Cụ AI', description: 'Chatbot & Tạo ảnh', icon: 'Bot' },
  { id: 'others', name: 'Khác', description: 'VPN & Tiện ích', icon: 'MoreHorizontal' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Netflix Premium 4K',
    description: 'Xem phim 4K Ultra HD trên mọi thiết bị. Giao hàng tự động.',
    basePrice: 119000,
    originalPrice: 260000,
    category: 'Giải Trí',
    image: 'https://picsum.photos/id/1/400/300',
    rating: 4.9,
    salesCount: 1540,
    featured: true,
    isHot: true,
    types: [
      { label: 'Dùng Chung', priceModifier: 1.0 },
      { label: 'Tài Khoản Riêng', priceModifier: 3.5 }
    ],
    options: [
      { label: '1 Tháng', multiplier: 1, durationMonths: 1 },
      { label: '3 Tháng', multiplier: 2.8, durationMonths: 3 },
      { label: '6 Tháng', multiplier: 5.4, durationMonths: 6 },
      { label: '1 Năm', multiplier: 10, durationMonths: 12 },
    ],
    inStock: true
  },
  {
    id: 'p2',
    title: 'Spotify Premium',
    description: 'Nghe nhạc không quảng cáo, tải nhạc offline. Nâng cấp chính chủ.',
    basePrice: 69000,
    originalPrice: 165000,
    category: 'Giải Trí',
    image: 'https://picsum.photos/id/2/400/300',
    rating: 4.8,
    salesCount: 890,
    featured: true,
    types: [
      { label: 'Nâng Cấp Chính Chủ', priceModifier: 1.0 }
    ],
    options: [
      { label: '3 Tháng', multiplier: 1, durationMonths: 3 },
      { label: '6 Tháng', multiplier: 1.8, durationMonths: 6 },
      { label: '1 Năm', multiplier: 3.2, durationMonths: 12 },
    ],
    inStock: true
  },
  {
    id: 'p3',
    title: 'ChatGPT Plus (GPT-4)',
    description: 'Truy cập GPT-4, DALL-E 3 và phân tích dữ liệu nâng cao.',
    basePrice: 249000,
    originalPrice: 500000,
    category: 'Công Cụ AI',
    image: 'https://picsum.photos/id/3/400/300',
    rating: 5.0,
    salesCount: 2300,
    featured: true,
    isHot: true,
    types: [
      { label: 'Dùng Chung', priceModifier: 1.0 },
      { label: 'Tài Khoản Riêng', priceModifier: 2.2 }
    ],
    options: [
      { label: '1 Tháng', multiplier: 1, durationMonths: 1 }
    ],
    inStock: true
  },
  {
    id: 'p4',
    title: 'Canva Pro',
    description: 'Thỏa sức sáng tạo với hàng triệu mẫu thiết kế, font chữ Premium.',
    basePrice: 89000,
    originalPrice: 300000,
    category: 'Làm Việc & Học Tập',
    image: 'https://picsum.photos/id/4/400/300',
    rating: 4.9,
    salesCount: 1100,
    types: [
      { label: 'Nâng Cấp Team', priceModifier: 1.0 }
    ],
    options: [
      { label: 'Vĩnh Viễn', multiplier: 1, durationMonths: 99 }
    ],
    inStock: true
  },
  {
    id: 'p5',
    title: 'YouTube Premium',
    description: 'Xem video không quảng cáo, phát nền và YouTube Music Premium.',
    basePrice: 59000,
    originalPrice: 180000,
    category: 'Giải Trí',
    image: 'https://picsum.photos/id/5/400/300',
    rating: 4.7,
    salesCount: 500,
    featured: true,
    types: [
      { label: 'Nâng Cấp Email', priceModifier: 1.0 }
    ],
    options: [
      { label: '6 Tháng', multiplier: 1, durationMonths: 6 },
      { label: '1 Năm', multiplier: 1.8, durationMonths: 12 },
    ],
    inStock: true
  },
  {
    id: 'p6',
    title: 'Midjourney Standard',
    description: 'Tạo ra những tác phẩm nghệ thuật AI tuyệt đẹp với Midjourney.',
    basePrice: 375000,
    originalPrice: 750000,
    category: 'Công Cụ AI',
    image: 'https://picsum.photos/id/6/400/300',
    rating: 4.8,
    salesCount: 300,
    types: [{ label: 'Dùng Chung Riêng Tư', priceModifier: 1.0 }],
    options: [{ label: '1 Tháng', multiplier: 1, durationMonths: 1 }],
    inStock: false
  },
    {
    id: 'p7',
    title: 'Duolingo Plus',
    description: 'Học ngoại ngữ nhanh hơn, không quảng cáo và không giới hạn trái tim.',
    basePrice: 99000,
    originalPrice: 300000,
    category: 'Làm Việc & Học Tập',
    image: 'https://picsum.photos/id/7/400/300',
    rating: 4.9,
    salesCount: 450,
    types: [{ label: 'Gói Gia Đình', priceModifier: 1.0 }],
    options: [{ label: '1 Năm', multiplier: 1, durationMonths: 12 }],
    inStock: true
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Top 5 Công Cụ AI Cần Thiết Năm 2025',
    summary: 'Khám phá những công cụ AI mới nhất đang cách mạng hóa năng suất làm việc.',
    date: '15 Th10, 2024',
    category: 'Xu Hướng AI',
    image: 'https://picsum.photos/id/20/800/600',
    author: 'Sarah Tech',
    readTime: '5 phút đọc',
    content: `
      <p class="mb-4">Trí tuệ nhân tạo đang phát triển với tốc độ chóng mặt. Bước sang năm 2025, bối cảnh các công cụ năng suất đã thay đổi đáng kể. Dưới đây là top 5 công cụ AI thiết yếu cho người đi làm trong năm nay.</p>
      
      <h3 class="text-xl font-bold text-white mt-8 mb-4">1. ChatGPT Plus (GPT-4)</h3>
      <p class="mb-4">Vẫn là vua của sự đa năng. Với các tính năng phân tích dữ liệu mới và tích hợp DALL-E 3, ChatGPT Plus không chỉ là chatbot mà còn là trợ lý toàn diện cho lập trình, viết lách và sáng tạo hình ảnh.</p>
      
      <h3 class="text-xl font-bold text-white mt-8 mb-4">2. Midjourney v6</h3>
      <p class="mb-4">Đối với các nhà thiết kế và sáng tạo, Midjourney tiếp tục đặt ra tiêu chuẩn cho việc tạo ảnh AI. Mức độ chân thực và khả năng hiểu prompt trong v6 đơn giản là không đối thủ.</p>
      
      <div class="bg-brand-800 p-4 rounded-lg border-l-4 border-brand-500 mt-8">
        <p class="italic text-gray-300">"Tương lai thuộc về những người biết cách cộng tác với AI, chứ không phải những người sợ hãi nó."</p>
      </div>
    `
  },
  {
    id: 'b2',
    title: 'Cách Tiết Kiệm Tiền Đăng Ký Dịch Vụ',
    summary: 'Mẹo và thủ thuật để quản lý các khoản thanh toán định kỳ và nhận ưu đãi tốt nhất.',
    date: '10 Th10, 2024',
    category: 'Hướng Dẫn',
    image: 'https://picsum.photos/id/21/800/600',
    author: 'Alex Saver',
    readTime: '4 phút đọc',
    content: `
      <p class="mb-4">Chúng ta đang sống trong nền kinh tế đăng ký. Từ xem phim, nghe nhạc đến phần mềm, mọi thứ đều tốn phí hàng tháng. Chi phí này cộng dồn rất nhanh. Dưới đây là cách bạn có thể cắt giảm hóa đơn mà không giảm chất lượng.</p>
      
      <h3 class="text-xl font-bold text-white mt-8 mb-4">1. Chia sẻ gói gia đình</h3>
      <p class="mb-4">Các dịch vụ như Spotify, Apple Music, YouTube Premium đều có gói gia đình rẻ hơn nhiều trên đầu người. Hãy rủ bạn bè hoặc người thân để chia sẻ chi phí.</p>
      
      <h3 class="text-xl font-bold text-white mt-8 mb-4">2. Sử dụng Marketplace Giá Rẻ</h3>
      <p class="mb-4">Các nền tảng như <strong>ZunoAcc</strong> cung cấp tài khoản dùng chung hợp pháp hoặc nâng cấp chính chủ giá rẻ. Bạn có thể sử dụng dịch vụ tương tự với giá thấp hơn tới 70%.</p>
    `
  },
  {
    id: 'b3',
    title: 'Netflix vs Disney+: Nên Chọn Cái Nào?',
    summary: 'So sánh chi tiết hai gã khổng lồ trong ngành phát trực tuyến.',
    date: '05 Th10, 2024',
    category: 'Giải Trí',
    image: 'https://picsum.photos/id/22/800/600',
    author: 'Mike Stream',
    readTime: '6 phút đọc',
    content: `
      <p class="mb-4">Cuộc chiến streaming đang nóng lên. Với quá nhiều lựa chọn, thật khó để quyết định nên chi tiền vào đâu. Hôm nay chúng ta so sánh Netflix và Disney+.</p>
      <h3 class="text-xl font-bold text-white mt-8 mb-4">Thư viện nội dung</h3>
      <p class="mb-4"><strong>Netflix</strong> thắng về số lượng và sự đa dạng. Nếu bạn thích cày phim mới liên tục, Netflix là chân ái.</p>
      <p class="mb-4"><strong>Disney+</strong> là ngôi nhà của các thương hiệu lớn như Marvel, Star Wars, Pixar. Nếu bạn là fan của các vũ trụ này, Disney+ là bắt buộc.</p>
      
      <p class="mt-4">Hoặc tốt hơn hết, hãy ghé shop của chúng tôi để sở hữu cả hai với chi phí chỉ bằng một phần nhỏ!</p>
    `
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Minh Tuấn',
    avatar: 'https://picsum.photos/id/64/100/100',
    rating: 5,
    comment: 'Giao hàng ngay lập tức như cam kết! Netflix 4K xem mượt mà. Rất đáng tiền.',
    productName: 'Netflix Premium'
  },
  {
    id: 'r2',
    user: 'Hương Ly',
    avatar: 'https://picsum.photos/id/65/100/100',
    rating: 5,
    comment: 'Tiết kiệm được bao nhiêu tiền nhờ ZunoAcc. Support cũng rất nhiệt tình nữa.',
    productName: 'Spotify Premium'
  },
  {
    id: 'r3',
    user: 'Đức Anh',
    avatar: 'https://picsum.photos/id/66/100/100',
    rating: 4,
    comment: 'ChatGPT Plus dùng chung khá ổn, thi thoảng hơi lag tí nhưng giá này thì quá ngon.',
    productName: 'ChatGPT Plus'
  }
];