# Avatar Generator - LUMIERE MIDTOWN

Trang tạo avatar với frame LUMIERE MIDTOWN cho social network.

## Tính năng

### 🖼️ Upload ảnh
- **Drag & Drop**: Kéo thả ảnh trực tiếp vào khu vực upload
- **Click to Upload**: Click vào khu vực upload để chọn file
- **Hỗ trợ format**: JPG, PNG, WebP, GIF

### 🎨 Chỉnh sửa ảnh
- **Zoom**: Phóng to/thu nhỏ ảnh (0.5x - 3x)
- **Xoay**: Xoay ảnh (-180° đến +180°)
- **Lật**: Lật ảnh theo chiều ngang
- **Reset**: Khôi phục về trạng thái ban đầu

### 🖼️ Frame thiết kế
- **Circular Frame**: Khung tròn với viền xanh đậm
- **Brand Text**: Logo LUMIÈRE MIDTOWN THE GLOBAL CITY
- **Campaign Text**: 
  - Trái: "SỰ TRỞ LẠI CỦA"
  - Phải: "BIỂU TƯỢNG TINH ANH"

### 📤 Export & Chia sẻ
- **Download**: Tải ảnh về máy (PNG, 800x800px)
- **Social Share**: Chia sẻ trực tiếp lên social media
- **Quality**: Độ phân giải cao (0.9)

## Cách sử dụng

1. **Truy cập trang**: `/avatar-generator` hoặc `/en/avatar-generator`
2. **Upload ảnh**: Kéo thả hoặc click để chọn ảnh
3. **Chỉnh sửa**: Sử dụng các thanh trượt để điều chỉnh
4. **Export**: Click "Tạo lại" để tải về hoặc "Chia sẻ" để chia sẻ

## URL truy cập

- **Tiếng Việt**: `https://yourdomain.com/avatar-generator`
- **Tiếng Anh**: `https://yourdomain.com/en/avatar-generator`

## Công nghệ sử dụng

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Image Processing**: HTML5 Canvas API
- **File Handling**: FileReader API, Drag & Drop API
- **Social Sharing**: Web Share API (fallback: download)

## Cấu trúc file

```
src/
├── app/[locale]/(public)/avatar-generator/
│   ├── page.tsx              # Trang chính
│   └── README.md             # Hướng dẫn này
├── components/
│   └── avatar-generator/
│       ├── AvatarGenerator.tsx   # Component chính
│       ├── ImagePreview.tsx      # Preview ảnh
│       ├── ImageUpload.tsx       # Upload ảnh
│       ├── TextElement.tsx       # Element text
│       ├── TextEditor.tsx        # Editor text
│       ├── ShareDialog.tsx       # Dialog chia sẻ
│       ├── ImageControls.tsx     # Điều khiển ảnh
│       ├── TextControls.tsx      # Điều khiển text
│       ├── TabbedControls.tsx    # Tab điều khiển
│       └── index.ts              # Export components
└── utils/
    └── ImageExport.ts        # Xử lý export ảnh
```

## Tính năng tương lai

- [ ] Thêm text overlay
- [ ] Nhiều frame design khác
- [ ] Filter và effect
- [ ] Batch processing
- [ ] Cloud storage integration
- [ ] Social media preview

## Hỗ trợ

Nếu gặp vấn đề, vui lòng kiểm tra:
1. Trình duyệt có hỗ trợ HTML5 Canvas
2. File ảnh không quá lớn (< 10MB)
3. Kết nối internet ổn định
