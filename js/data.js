// Project, page, and flipbook data extracted from portfolio
// 2. Project Data Divided into 2 Main Folders
    const FOLDERS = {
      pharma: {
        title: 'Pharma & Healthcare Digital',
        items: [
          {
            id: 'lactogen', thumb: './assets/img_035.jpg',
            label: 'EDA, Draw',
            brand: 'Lactogen',
            color: 'from-sky-500 to-blue-800',
            deliverables: 'Character Design • Medical Illustration • Interactive EDA',
            desc: 'Tự vẽ nhân vật em bé và mô phỏng trực quan cơ chế lợi khuẩn đường ruột giúp trình dược viên dễ giải thích cho bác sĩ và mẹ bỉm.',
            highlights: [
              { img: './assets/img_036.png', caption: 'Nhân vật lợi khuẩn L.reuteri & 4 lợi ích cốt lõi' },
              { img: './assets/img_037.png', caption: 'Chiến binh lợi khuẩn L.reuteri bảo vệ đường ruột' },
              { img: './assets/img_038.png', caption: 'Minh họa cơ chế đường ruột & lactose' }
            ],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexhnO09o/b7DLNueuocFKj_blixC87g/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'vinamilk', thumb: './assets/img_039.jpg',
            label: 'Idea, KV, EDA',
            brand: 'Sure Diecerna (Vinamilk)',
            color: 'from-emerald-500 to-teal-800',
            deliverables: 'Key Visual Concept • Photo Manipulation • EDA',
            desc: 'Dựng hình ảnh ẩn dụ khu vườn xanh mát trên kiềng ba chân (Dinh dưỡng – Đường huyết – Tâm lý) cho người tiểu đường.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGex8MuPTs/aeShDNdxmSFCRmGX9Pdx3g/view?embed',
            canvaRatio: '75.348%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'novonordisk', thumb: './assets/img_040.png',
            label: 'EDA System',
            brand: 'Novo Nordisk',
            color: 'from-blue-600 to-indigo-900',
            deliverables: '41-Page e-Detail Aid • Navigation Map • Clinical Charts',
            desc: 'Hệ thống EDA lâm sàng 41 trang với bản đồ mục lục phân tầng và điều hướng nhánh thông minh.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexgzSqa0/4KSWaGIQ4lv_zIoZFSvPww/view?embed',
            canvaRatio: '75%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'gaviscon', thumb: './assets/img_041.png',
            label: 'Mini Game',
            brand: 'Gaviscon',
            color: 'from-pink-600 to-rose-900',
            deliverables: 'Interactive Mini Game • Healthcare Digital',
            desc: 'Thiết kế Mini Game tương tác giúp trình dược viên tạo không khí hứng thú khi giới thiệu sản phẩm.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexqwQbD8/p6DCcKKTseyqnr_eDYp6EA/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'tavanic', thumb: './assets/img_042.jpg',
            label: 'EDA',
            brand: 'Tavanic (Sanofi)',
            color: 'from-cyan-700 to-slate-900',
            deliverables: 'e-Detail Aid • Tech Visuals',
            desc: 'Hệ thống slide y khoa nhấn mạnh hiệu quả điều trị với hiệu ứng thị giác sắc nét.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexlmTxto/fxFiFbX5kB4rAei-ge5TFQ/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'transtal', thumb: './assets/img_043.jpg',
            label: 'EDA',
            brand: 'Transtal',
            color: 'from-rose-700 to-stone-800',
            deliverables: 'e-Detail Aid • Artistic Key Visual',
            desc: 'Kết hợp nét thư pháp truyền thống và bố cục y khoa hiện đại.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGextiGRr0/l1QXI-b8zzBF7Dt-T8D0nA/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'sanlein', thumb: './assets/img_044.jpg',
            label: 'EDA',
            brand: 'Sanlein (Santen)',
            color: 'from-sky-600 to-indigo-900',
            deliverables: 'Ophthalmology EDA • Interactive UI',
            desc: 'Thiết kế EDA chuyên khoa nhãn khoa sạch sẽ, chuẩn xác thông số y tế.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexmQxu24/3GdoRMw58kh8wFo9bYmxdQ/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'diquas', thumb: './assets/img_045.jpg',
            label: 'EDA / KV Anim',
            brand: 'Diquas',
            color: 'from-teal-600 to-cyan-900',
            deliverables: 'EDA • Key Visual Animation',
            desc: 'Kết hợp Key Visual chuyển động và giao diện EDA trực quan.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGextFlSEI/DKvn1Dd6JNTm8XSQ7fvtKw/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'nestogen', thumb: './assets/img_046.png',
            label: 'EDA',
            brand: 'Nestogen (Nestlé)',
            color: 'from-amber-600 to-orange-900',
            deliverables: 'Nutrition EDA • Illustration',
            desc: 'EDA dinh dưỡng cho trẻ nhỏ với màu sắc ấm áp và minh họa sinh động.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGh-UZLALk/HNBFs4Yt5Kwxj3mzxgrB8A/view?embed',
            canvaRatio: '75.0183%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'glyxambi', thumb: './assets/img_047.jpg',
            label: 'EDA',
            brand: 'Glyxambi',
            color: 'from-emerald-700 to-slate-900',
            deliverables: 'Cardio-Metabolic EDA',
            desc: 'Hệ thống slide trình bày dữ liệu lâm sàng mạch lạc, dễ tra cứu.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexuR1y5U/E2X5114fMs9hUDKTHC6Zcw/view?embed',
            canvaRatio: '75.0366%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'empareg',
            thumb: './assets/img_048.png',
            label: 'Presentation',
            brand: 'Empa-REG Conference',
            color: 'from-indigo-700 to-slate-900',
            deliverables: 'Conference Presentation • Data Visuals',
            desc: 'Bộ slide thuyết trình hội nghị công bố kết quả nghiên cứu Empa-REG.',
            highlights: [],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGexhNL5mM/052oft3c-60LErLWcObjwg/view?embed',
            canvaRatio: '70.4952%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          }
        ]
      },
      branding: {
        title: 'Branding',
        items: [
          {
            id: 'vina_amazing',
            thumb: "./assets/img_049.jpg",
            label: 'Logo & CIP • Flipbook',
            brand: 'Vina AMAZING',
            color: 'from-rose-600 to-lime-800',
            deliverables: '8-Page Brand Identity Guidelines • Logo & CIP',
            desc: 'Bộ nhận diện thương hiệu Vina AMAZING (phân phối mỹ phẩm), bao gồm ý tưởng mindmap, hệ thống lưới tỷ lệ logo, bảng màu và ứng dụng văn phòng phẩm.',
            flipbookId: 'vina_amazing',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'nhatvy_cip',
            thumb: "./assets/img_050.jpg",
            label: 'Brand Guidelines • Flipbook',
            brand: 'Nhật Vy Premium Spa & Clinic',
            color: 'from-stone-700 to-zinc-950',
            deliverables: '22-Page Brand Identity Guidelines • Logo & CIP',
            desc: 'Cẩm nang nhận diện thương hiệu 22 trang cho Nhật Vy Premium Spa & Clinic: ý nghĩa hoa sen – mặt trời – vương miện, quy chuẩn lưới, ấn phẩm văn phòng và quà tặng.',
            flipbookId: 'nhatvy_cip',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'zecchino_cip',
            thumb: "./assets/img_051.jpg",
            label: 'Brand Guidelines • Flipbook',
            brand: 'Zecchino Business Solutions',
            color: 'from-emerald-700 to-stone-900',
            deliverables: '24-Page Brand Identity Guidelines • Logo & CIP',
            desc: 'Bộ quy chuẩn nhận diện thương hiệu 24 trang cho Công ty TNHH Zecchino: tỷ lệ logo, kiểu chữ, bảng màu Pantone, bộ ấn phẩm văn phòng, đồng phục và bảng hiệu.',
            flipbookId: 'zecchino_cip',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'ausiic_cip',
            thumb: "./assets/img_052.jpg",
            label: 'Brand Guidelines • Flipbook',
            brand: 'AUSIIC',
            color: 'from-blue-800 to-red-900',
            deliverables: '22-Page Brand Identity Guidelines • Logo & CIP',
            desc: 'Cẩm nang nhận diện thương hiệu 22 trang cho AUSIIC (Tư vấn Di trú & BĐS Úc Châu): cấu trúc logo cánh buồm, typography, ấn phẩm văn phòng, bảng hiệu và quà tặng marketing.',
            flipbookId: 'ausiic_cip',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          }
        ]
      },
      event: {
        title: 'Events',
        items: [
          {
            id: 'imgh_xmas_tet',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_ePA0iryntv98Rtwsog62oXlRt2Bk5z0np6gYs4xHPEG5JJI7IINFxN65EWobRBatSBl9ScY7AHMEveK1sbim6J-8bbcigug2ihRv8lgbfc6Hx2heuWshIWNXgz0-wvU6ay6HkPdK9W-LqA2F8q7kXJtcPKyJUYSTKo26SJl2Bd9PovcOZqWcJi2bH0YT/s1200/20241223_174741.jpg',
            label: 'Event Backdrop',
            brand: 'IMGH — Giáng sinh & Tết 2025',
            color: 'from-red-700 to-amber-800',
            deliverables: 'Backdrop Giáng sinh • Backdrop Tết 2025',
            desc: 'Thiết kế hệ thống backdrop sự kiện Giáng sinh và Tết 2025 cho công ty IMGH.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_ePA0iryntv98Rtwsog62oXlRt2Bk5z0np6gYs4xHPEG5JJI7IINFxN65EWobRBatSBl9ScY7AHMEveK1sbim6J-8bbcigug2ihRv8lgbfc6Hx2heuWshIWNXgz0-wvU6ay6HkPdK9W-LqA2F8q7kXJtcPKyJUYSTKo26SJl2Bd9PovcOZqWcJi2bH0YT/s1600/20241223_174741.jpg', caption: 'Backdrop sự kiện Giáng sinh IMGH' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSaS8kI-Krxy60ql5ZaY0WrFOKYlQFYl3S09N2ugEkhNpevTDBpd6sRwlLjb9Xs1obybCPo9MnKpzQZ1lGbO9KxvZ-cswrzejlwQKUYnXLX2bE8GRD6m1B8XsaVqubG-05cxO8GAWQhE_cPcRewTW58OurI3xNfEiBOGI_RMfk3MdqXf7c-1sAXiISlgQe/s1600/bd_V2.png', caption: 'Backdrop Tết 2025 IMGH — Phiên bản 1' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjP-tklUVNw3I4Mi6cuaVozEdR1DtXbCQbeZqbG2xF7xCnpQ01bUzjQ3xFSqmDkCjdVFGF0lWiuKuRaNya9szrZLljpJcqpnUiF78GNAWkj7p4q7dF-ZoWye67gIQSoWZ0kq2E_sdGsQ2OSVEl-PIoBb566dhzATKqjVKaubXjpU3HAryKACqsRhp_8IxG9/s1600/bd_V5.png', caption: 'Backdrop Tết 2025 IMGH — Phiên bản 2' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'glyxambi_event',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiOcoR6n1Q6C-6TZIWEsvu8fWpZnlC60dw0KyC8ewNGLFQiqvFp1wEufW2OTKY63P3dQPmsE-AKbJVv7QR9RIW_P2yeGjOkugE0SNgX9-Z_cGUeMm-9SIXChRJtLPvS8sYoD68nqmyxsHruHXCLUtMeP2SdzB3QL3tZRHkFP1vTl9qsb5V9q2yHvIc8RRd/s1280/Centerpiece.jpg',
            label: 'Pharma Event',
            brand: 'Glyxambi — Sự kiện quảng bá',
            color: 'from-cyan-700 to-teal-900',
            deliverables: 'Centerpiece • Event Booth • Interactive Deck',
            desc: 'Thiết kế vật phẩm trưng bày (centerpiece) và tài liệu trình chiếu cho sự kiện quảng bá thuốc Glyxambi.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiOcoR6n1Q6C-6TZIWEsvu8fWpZnlC60dw0KyC8ewNGLFQiqvFp1wEufW2OTKY63P3dQPmsE-AKbJVv7QR9RIW_P2yeGjOkugE0SNgX9-Z_cGUeMm-9SIXChRJtLPvS8sYoD68nqmyxsHruHXCLUtMeP2SdzB3QL3tZRHkFP1vTl9qsb5V9q2yHvIc8RRd/s1280/Centerpiece.jpg', caption: 'Centerpiece trưng bày tại sự kiện quảng bá thuốc Glyxambi' }
            ],
            hasCanva: true,
            canvaUrl: 'https://www.canva.com/design/DAGeypQHsmM/yq4se7shZl2Yrwl7R8lBow/view?embed',
            canvaRatio: '83.8298%',
            canvaNote: 'Bấm nút Next / Back để trải nghiệm widget.'
          },
          {
            id: 'amoa_stage',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgO3quaIdrXs5H9Pptjz7pGe4q2lIqcykxwt7s59PS6CwOBM1rnPvsJWbFavgtI1taIX714Z7hbf4oL3YsTMFWh1_pbHqNb_J5ViU2KeNKnwhS3RS1DFM8l1K4eEqwB9nvckxgHbsm_EGYL7QpFC51nmZP60RsVd9826yOpeju9C7fSKFW_alh3XjYab_Zy/s1200/Mockup_SanKhau.jpg',
            label: 'Wedding & Event',
            brand: 'Amoa Studio — Sân khấu & Gallery',
            color: 'from-rose-600 to-amber-800',
            deliverables: 'Stage Mockup • Gallery • Backdrop Phối Cảnh',
            desc: 'Dựng phối cảnh sân khấu, khu vực gallery và backdrop chính cho các sự kiện tiệc cưới của Amoa Studio.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-J8K18Qmv4oBin0bgkskKYrh4dD9-0tHzFfNRPaG0NzkkixBd5430d31QXSN64DBunrEE7Kf4G3xGnEbEr_Of9skHBse6jVf23TLBvdcnzkiSD9XCiTOqh7gNxy3I5JCjsg3l3dRghml7MyQwl3uvZC-ojaaIa5adh3xwqV2N4UoJ-JiXqEdJugX8yDI7/s1400/Mockup_BD_V1.jpg', caption: 'Phối cảnh backdrop chính tiệc cưới' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5olwK6pLWVN6bAefx3PZvGuk6TkMIPC6b_GXOGESn1w1ZjDam_SDU6F-bicaflk5b9WXqQM_mf7tRVturDW3woOka6IeQIlWe_013fZyNvQuifQyCrImoXCUTCYibJgpglxty3h0qhVEVxgo-S_xk0csJ_t_O-yC4Bu9MqNTJt2PKfreLtxl9so-hV3FQ/s1400/Mockup_gallery.jpg', caption: 'Phối cảnh khu vực gallery trưng bày ảnh' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgO3quaIdrXs5H9Pptjz7pGe4q2lIqcykxwt7s59PS6CwOBM1rnPvsJWbFavgtI1taIX714Z7hbf4oL3YsTMFWh1_pbHqNb_J5ViU2KeNKnwhS3RS1DFM8l1K4eEqwB9nvckxgHbsm_EGYL7QpFC51nmZP60RsVd9826yOpeju9C7fSKFW_alh3XjYab_Zy/s1400/Mockup_SanKhau.jpg', caption: 'Phối cảnh sân khấu tiệc cưới' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbZBy3FcnK8NX4FgNm-VSzq_pmunkP9xpSicV0H0v6ZF7bfLqmVSsU4tjhS9Z8y_myjH-O7Td7y9ikXQVvQqEVCfRyE7HJ80eIxhn1CdK03cJFPVwh2OlKUp-EgJm1nEP9RMANePmGkwMGPiopIl-d76BaK3rv0Ez3hjVxy-lKur4IzaFZ-2hjZumq8sKO/s1400/MK_bd-sankhau_V2.jpg', caption: 'Backdrop sân khấu — Concept V2' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJ6Cw9WoJuKLMfObKKZ1T25K4hUEvELTxDt6xcWknp5j3fd9zsqMFkNqf_m-AOa9cFY7e1Kwi_oS8icPKMaGFT22dfh8FwhI8hHAOAnNw-JQZ8A-YJ-xEOjaN4J1jfIGSttUmiB0m68KK6ZCMwSq9Tv-x_-rO-xli1ldbCzy4UpQ8RakX1VusKVrPOmLq1/s1400/Backdrop.jpg', caption: 'Backdrop chụp hình sự kiện' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjVfbSDo9FGMXrm0wDLny-YITBd2KNihmH04fjRIv-TirHZAA24c1F6UQvdSPxbM6KPfas6upjs-GciYPjamhVEGiF18QQZZmtiTzvm2vPSs4IIJW0Wg57YuBPta7FfAIA5V-IX2xzvFGxCkm5CKid5ambj5co2J4NsDHSCn6sIqaOYgAIysmmpiZ0z1sXW/s1400/san.jpg', caption: 'Phối cảnh không gian sảnh tiệc' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'amoa_welcome',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiu4VRWvIQNUuzy8nIV0nzML4BGElqlGgwBj1ORaTWSEK3xfvcGXmjySVv9Wk4HEMX_pJ_Nz9Cq-q5E4fwZI-qDgZrNtrHYUi7hpU7Q4ADz3NhOcHPhWZmiKDuMyNVO7fgH6gR10Qk_KYjF2oiQee6mTqvtDBGTQCIK_gey6rONTDT033Wrj6jSs5hhvtb7/s1200/mockup_welcome_V2.jpg',
            label: 'Welcome & Table',
            brand: 'Amoa Studio — Bảng chào & Bàn tiệc',
            color: 'from-pink-600 to-rose-900',
            deliverables: 'Welcome Board • Bàn Gallery • Thùng Tiền',
            desc: 'Thiết kế và dựng phối cảnh khu vực đón khách, bảng welcome, bàn tiệc và thùng tiền mừng cho tiệc cưới Amoa Studio.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiu4VRWvIQNUuzy8nIV0nzML4BGElqlGgwBj1ORaTWSEK3xfvcGXmjySVv9Wk4HEMX_pJ_Nz9Cq-q5E4fwZI-qDgZrNtrHYUi7hpU7Q4ADz3NhOcHPhWZmiKDuMyNVO7fgH6gR10Qk_KYjF2oiQee6mTqvtDBGTQCIK_gey6rONTDT033Wrj6jSs5hhvtb7/s1200/mockup_welcome_V2.jpg', caption: 'Phối cảnh khu vực bảng Welcome V2' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgkOVE0VHaydQbd3jN4WDDqJCgMzjr1IaQf_l6z_6iN8_oZGYVaS6kK4CuicXLBZWgYqfB5sFHDFo0jGfNzLDkQzTT3Q0VKK4GKQqbkZY_qbTLdqKqk5yDzpV21bq6jjHKR0f2Z3I5j5pxhtcwmBT6boTZvA6zzY4GHRIeD4LtHb6yHSjYWxfr-Nihhd4U7/s1400/MK_ban-tiec.jpg', caption: 'Phối cảnh bàn tiệc sự kiện' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxAJuF43koHnj9rO1BN6kCp1nsCBfv4tutYPhCmk3tAY5RR3w9Sjh7R-3eT6nVpcHz0Qp2yD6RjxEC4P_G2JjTqJZmtVuXYZ4vHdd59dKqHRzNDguObmsm8slcpBHZMJNGCn_QTS8vNkpsjfAPkY1OMgRgWqS5Ry9W2cYW8MWzXUnbpP5CUk0w3VoWCTFu/s1362/MK_Bang-Chao-Tiec.jpg', caption: 'Mockup bảng chào tiệc' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjI_HzPKDvKpxzXX7pbTywZgahx86OfiGsXKz4BsGgVDlFXIA3HaXSZtT1ftVwWJpHz_pi0Mqf0_X1kMUIErCTVmS_8bARIyF7PFWIQdoZKmZuku1liBH6W2E-M2lMvHVN9nHmVT77X_cDwTgwqdt0J8B4FMQQjbhO0bnQX6nZGuh5anNeSeRSKvYo4zhz0/s1400/MK_Thung-tien.jpg', caption: 'Mockup thùng tiền mừng tiệc cưới' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpSIfxgCE85MRpWtC1gLuIUtHYJCr_S-1o7T-KUiBzdtr-lmq2Sm41R-q19yuzrepoXVCnKslRXlW33rFpCNWnQmm31L-q3QI3QTmgLu3E3knCHjitpTqVdmJWSpUZ8b91l4W-P71wogwbqeiP_R3irjAs7Sv-kSpDEQ63mfYm4K8fL-DaA6-bO_qxBU6z/s1400/Tiec_ba%CC%89ng-cha%CC%80o.jpg', caption: 'Thiết kế bảng chào tiệc' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCrhXki9ah292OjN_wP4HzbHjqpnpCW43cQDRmXJCEZXzrn-00X8HNLJXn7KBtYZbpc0tF62IUAmL0Mf4Wncsw7tp_ihriR-T7ed_YPXhfK89zWRFV8xgGH8I_CgZbAuT2pNaLDX0bL3b5vRsn7GcX1aDT_mnZwqe9bXCe9CSheZXfzdPqEg0MdvlFQCRc/s930/MK_Bang-Welcome.jpg', caption: 'Mockup bảng Welcome đứng' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhKcoAA05974KT5j3zaBo3S9rQIlAsZIHV5l6q-Hp1sWgzLbJTeuug293OyT10UTDbF0qYib0xz_4riP-TJWciHFPy4m_xjONYAhT_CqhkWQilMgaKsb_ZWpRuBFidHEgsTQJhxm9r0fsbodxX56oh0AZl98j4ZZN33LCRlGv4O70a5vjW0NOPIZXSjMPlR/s684/ba%CC%89ng-cha%CC%80o.png', caption: 'Thiết kế bảng chào sự kiện' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'amoa_birthday',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUEVLivAyu3Ymsb35GTr5YlUfmg85gd3-flgDEGrJ9ncg2fTcU2AJP7wYNKzkCkAPLAo7Q0LXD2T-pfsjg_PGmhabs7YA1UxMKFwxx9eM4fVKE1eLi-hp8XOG-LNQAqnJI-hrSddXNg_ujxTlyXEWhyjBmTYSMvAo19DBfMNqYK33AtxSo_X4nMBpuyeTr/s1200/Untitled_Artwork_V2.jpg',
            label: 'Birthday & Gate',
            brand: 'Amoa Studio — Backdrop Sinh nhật & Cổng chào',
            color: 'from-amber-600 to-rose-800',
            deliverables: 'Backdrop Sinh Nhật • Cổng Chào • Backdrop Phụ',
            desc: 'Thiết kế minh họa, cổng chào và backdrop trang trí tiệc sinh nhật, sự kiện theo yêu cầu tại Amoa Studio.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUEVLivAyu3Ymsb35GTr5YlUfmg85gd3-flgDEGrJ9ncg2fTcU2AJP7wYNKzkCkAPLAo7Q0LXD2T-pfsjg_PGmhabs7YA1UxMKFwxx9eM4fVKE1eLi-hp8XOG-LNQAqnJI-hrSddXNg_ujxTlyXEWhyjBmTYSMvAo19DBfMNqYK33AtxSo_X4nMBpuyeTr/s1400/Untitled_Artwork_V2.jpg', caption: 'Phối cảnh trang trí tiệc V2' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj2Lmh3RXVPKJS_Rcf6cG58Dxi1fSUnQ5f_w3-y-utlS_IAc6Bzq3qZF7QRHMlm8_9RdN-hIYXB8Ns3_y3JXqJwrYJ-yVSsTM2O9hbiDhSDcT6wWcvyRyinmNzFfF-nMe40OkilhYN0lbA5KhvpXBiywp9nK9dheT07zzP8WMEuzDn0E02leEDdzXDRvT3S/s1400/MK_bd_8.jpg', caption: 'Mockup backdrop sinh nhật' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj8c_xyw7u7zsTkZH3SY1FC73zt5qImkhsNSHhurnjhEQnRbqwk38ClKcHW2SlIDlpeQhNRlTrRlrPyqGvlFiJbD_XMJAVDV4IWtsVZcP_f3-lNJwfMk34oNEbpkldl6QF3PZpSU3Br8jSdt_dkb2n-8I59JgnPdqwsxrg10QMg-JeBZaObe3xnpvI7DPIc/s1400/MK_bd-phu_V1.jpg', caption: 'Mockup backdrop phụ sự kiện' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglQ74qH_FQllPlwP7YCEBY6cIjGjvlg738vn3MmOWuFDq1bliPlaVBijuRr40UgPxX74_81KgllyKG5pG2D0NIdG9MXax3-moP-4PDUPU8BQ18NEbPtidb_VdbEuBLoYoeoLiNpdEDfh32q1pksTac4XWXjau8IXgpoyPWI1YX-DxNhqDTaxQc06D0n_0m/s1400/bd_3.jpg', caption: 'Backdrop sự kiện — Concept 3' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjkm3kW5E5w0Sbmd0yydA7ROi8QytBjgulr2KDt3JSoJMwp6NVXYusLmZzgJtv3UBSIqvgTDr_g01TGwTP-ibAdujZQ-xZ0hbYVbGkshgD21LrS8z3xOoxjotdhg8CJ0NQg5eHCqNL8idlucfxMaAWqW1r-pUielBiB1PJvNW2WeFSrjFsTsi2U2tmDLEbR/s1400/Cong-chao.jpg', caption: 'Thiết kế cổng chào sự kiện' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7lsvGadrLosra6heUqZEG-nRgm8bHJiauXaxO27iAYKBaDG9s0zAZmbHMxb4Wvaey17p4W2PXbbNHS_sYWNl0n1LBB4Fpoy-tBrZC8FveiNGkvxQP-c0YiHIil0LSXdOqapavp5xyGxnsuvGID0BFFqvxoW853kqj4HoFbaQiA169O6B7P5d64s9CaXiN/s1400/nen_5.jpg', caption: 'Phông nền trang trí sự kiện' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhsPYykfzMQbsbYhHLbI8QjhhyphenhyphenzlBjMX1D5VoS32pvcx8cqmOkqVPJh0ZGymoJOPsJ1nNYUnCXJ4UaY_UXKRVDn8Wi4HnD7yHgoMkJ_OZnDEcJJ_pbOaklNngB8uzUyWpLQF-BpW3NzBWDzdRHBeQ_SOeFNMq418YonppEs0lA6CfUpjroXcHBwhycohel0/s1366/Untitled_Artwork-2.jpg', caption: 'Minh họa không gian tiệc & decor' }
            ],
            hasCanva: false,
            canvaNote: ''
          }
        ]
      },
      print: {
        title: 'Print & Publication',
        items: [
          {
            id: 'bep_calendar_2027',
            thumb: './assets/img_071.jpg',
            label: 'Desk Calendar • 3D Mockup',
            brand: 'BePharco (BEP) — Lịch Bàn 2027',
            color: 'from-sky-900 to-blue-950',
            deliverables: 'Lịch Bàn 25 × 16 • 13 Tờ (26 Trang) • Mockup 3D Tương Tác',
            desc: 'Thiết kế lịch bàn 2027 cho BePharco (BEP) kèm mockup 3D tương tác: nhấp hoặc vuốt để lật 13 tờ lịch 2 mặt, chuyển mặt trước/sau và chọn nhanh từng tháng.',
            highlights: [],
            widgetId: 'widget-bep-calendar-2027',
            widgetTitle: 'Mockup 3D Tương Tác — Lịch Bàn BePharco 2027',
            widgetNote: 'Nhấp hoặc vuốt trực tiếp trên trang lịch để lật, hoặc dùng thanh điều khiển bên dưới.',
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'bepharco_social',
            thumb: './assets/img_060.jpg',
            label: 'Social Post',
            brand: 'Bepharco — Bộ Social Post',
            color: 'from-sky-600 to-blue-950',
            deliverables: 'Social Media Posts • Event & Seasonal Visuals (10 ảnh)',
            desc: 'Bộ thiết kế ấn phẩm truyền thông mạng xã hội (Social Post) cho Công ty Cổ phần Dược phẩm Bến Tre (Bepharco): chương trình khách hàng thân thiết, ưu đãi doanh số, quay thưởng tri ân và các dịp lễ sự kiện.',
            highlights: [
              { img: './assets/img_061.jpg', caption: 'Đăng ký trở thành Khách hàng thân thiết Bepharco' },
              { img: './assets/img_062.jpg', caption: 'Ưu đãi doanh số tháng 01.2026' },
              { img: './assets/img_063.jpg', caption: 'Thiệp chúc mừng Ngày Quốc tế Phụ nữ 8/3' },
              { img: './assets/img_064.jpg', caption: 'Chúc mừng Ngày Sức khỏe Thế giới 07-04' },
              { img: './assets/img_065.jpg', caption: 'Cuộc thi nội bộ Mừng ngày thành lập công ty 63 năm' },
              { img: './assets/img_066.jpg', caption: 'Thiệp chúc mừng Tết Trung Thu Bepharco' },
              { img: './assets/img_067.jpg', caption: 'Chúc mừng Ngày Dược sĩ Thế giới 25.09.2026' },
              { img: './assets/img_068.jpg', caption: 'Cuộc thi nội bộ Chào mừng 20.10 — Thanh Tâm Như Trà' },
              { img: './assets/img_069.jpg', caption: 'Thiệp chúc mừng Ngày Nhà giáo Việt Nam 20-11' },
              { img: './assets/img_070.jpg', caption: 'Quay thưởng Tri ân Khách hàng thân thiết' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'bep_bloc_2027',
            thumb: './assets/img_072.jpg',
            label: 'Bloc Calendar • 3D Metalize',
            brand: 'BePharco (BEP) — Lịch Bloc 2027',
            color: 'from-sky-900 to-blue-950',
            deliverables: 'Lịch Bloc 3D Metalize & Chiết Quang • Mockup Tương Tác',
            desc: 'Thiết kế lịch bloc 2027 cho BePharco (BEP) kèm mô phỏng 3D hiệu ứng metalize, ánh xà cừ chiết quang và phủ Spot UV tương tác.',
            highlights: [],
            widgetId: 'widget-bep-bloc-2027',
            widgetTitle: 'Mô Phỏng 3D Tương Tác — Lịch Bloc BePharco 2027',
            widgetNote: 'Di chuột hoặc chạm để nghiêng 3D, kéo để xoay/thu phóng và quan sát hiệu ứng metalize, chiết quang.',
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'tupperware_ebrochure',
            thumb: "./assets/img_059.webp",
            label: 'E-Brochure • Flipbook',
            brand: 'Tupperware — Yêu Thương Lan Tỏa',
            color: 'from-rose-600 to-amber-900',
            deliverables: '16-Page E-Brochure • Interactive Flipbook',
            desc: 'E-brochure 16 trang chiến dịch Yêu Thương Lan Tỏa của Tupperware.',
            flipbookId: 'tupperware_ebrochure',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'imgh_cover',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEia7NCDjdjgYvzVe-t8jZu69rNx0sEfjJzTQUet99LvJ6Wu9PSLT1FotzMGBOqLPGVwY2vpRCZJbsJX-R7t501xHRRseZqWvsw14RKmEeNXzU5LSGMMMa3mWPpftPVaSR12evgwRyYXAqRj6l4TfAdyCWc9ghyphenhyphenN4Uf5RXpHpNE-HqYA2v37NwvWYavo-yXK/s2215/Cover_V4_OL.png',
            label: 'Magazine Cover',
            brand: 'IMGH — Cover Tuổi Trẻ',
            color: 'from-sky-700 to-slate-900',
            deliverables: 'Print Cover Design',
            desc: 'Thiết kế trang bìa ấn phẩm Tuổi Trẻ cho IMGH.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEia7NCDjdjgYvzVe-t8jZu69rNx0sEfjJzTQUet99LvJ6Wu9PSLT1FotzMGBOqLPGVwY2vpRCZJbsJX-R7t501xHRRseZqWvsw14RKmEeNXzU5LSGMMMa3mWPpftPVaSR12evgwRyYXAqRj6l4TfAdyCWc9ghyphenhyphenN4Uf5RXpHpNE-HqYA2v37NwvWYavo-yXK/s2215/Cover_V4_OL.png', caption: 'Cover Tuổi Trẻ — IMGH' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'ofev',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2m6c0dko-Uak_CeTaWHqQTj_4ooEw4R7NKoORvFAao_kaV94KgYWGHNfYIg1Rlbx55KagJZkYWbMGqpkDermFITNfAJqJOCWHN8VYDBc0_PtFlPS47oC9pQBSPvmxXcQ1xHWKKBDLjwRnx5CmznprpSt1BXTZmjWeWaKAQLswgj1iuJOGIgCSs0FSjcYe/s1832/iScreen%20Shoter%20-%2020241007195145783.jpg',
            label: 'Brochure',
            brand: 'Ofev',
            color: 'from-slate-600 to-zinc-900',
            deliverables: 'Tri-fold Brochure • Anatomical Art',
            desc: 'Brochure gấp 3 chuyên sâu về bệnh lý phổi với hình ảnh giải phẫu và thông điệp rõ ràng.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2m6c0dko-Uak_CeTaWHqQTj_4ooEw4R7NKoORvFAao_kaV94KgYWGHNfYIg1Rlbx55KagJZkYWbMGqpkDermFITNfAJqJOCWHN8VYDBc0_PtFlPS47oC9pQBSPvmxXcQ1xHWKKBDLjwRnx5CmznprpSt1BXTZmjWeWaKAQLswgj1iuJOGIgCSs0FSjcYe/s1832/iScreen%20Shoter%20-%2020241007195145783.jpg', caption: 'Brochure gấp 3 chuyên sâu về bệnh lý phổi Ofev' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'glyxambi_popup',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikc9t4ZIObdVqDt2lsehIg1LbkXnc5oEuAV5k5VPO343NMor_JgZQ-CvMwTw1CHkT9iZ-piJPWPZTT4wvBN-9VDTjShT_NWewRZsgmSUySfj0iLcHjvXL5qzdu-V6rLlk8R-0cIe5bh1MLuE6R0kC_haIr_MDpHHOZtqH_bedAj8CIYKegJnqu_GtYuXys/s1650/MK_1.jpg',
            label: 'Pop-up Card',
            brand: 'Glyxambi — Pop-up Card',
            color: 'from-pink-600 to-teal-900',
            deliverables: '3D Pop-up Card Design & Mockup',
            desc: 'Thiết kế thiệp nổi (Pop-up card) 3D giới thiệu sản phẩm Glyxambi.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikc9t4ZIObdVqDt2lsehIg1LbkXnc5oEuAV5k5VPO343NMor_JgZQ-CvMwTw1CHkT9iZ-piJPWPZTT4wvBN-9VDTjShT_NWewRZsgmSUySfj0iLcHjvXL5qzdu-V6rLlk8R-0cIe5bh1MLuE6R0kC_haIr_MDpHHOZtqH_bedAj8CIYKegJnqu_GtYuXys/s1650/MK_1.jpg', caption: 'Mockup thiệp Pop-up Card Glyxambi' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'imgh_newsletter',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7uR5iC_tfM8k1QkSQn7HeDWvZ43ZCUle3909Yi451sxfuT0bBSwH1DoG0b510bDra7hQUmo1StuQvFWkmUSMhbmc6nvnX1w6DVKFaiQeupOxCz2SSQqTo2fBeWkgBb_uEtkRoY6jLcNpgyyGBHhhue-9xx153FjRlZx_U6NpHj-ukalIo8ChEUcFRmObR/w640-h452/Newsletter_V3-01.png',
            label: 'Newsletter (A2)',
            brand: 'IMGH — Newsletter (Dec & Jan)',
            color: 'from-amber-700 to-slate-900',
            deliverables: 'A2 Folded in Four • Print & Mockup',
            desc: 'Thiết kế bản tin nội bộ khổ A2 gấp 4 (số tháng 12 và tháng 1) cùng phối cảnh mockup cho IMGH.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7uR5iC_tfM8k1QkSQn7HeDWvZ43ZCUle3909Yi451sxfuT0bBSwH1DoG0b510bDra7hQUmo1StuQvFWkmUSMhbmc6nvnX1w6DVKFaiQeupOxCz2SSQqTo2fBeWkgBb_uEtkRoY6jLcNpgyyGBHhhue-9xx153FjRlZx_U6NpHj-ukalIo8ChEUcFRmObR/s3513/Newsletter_V3-01.png', caption: 'Newsletter tháng 12 — Mặt 1' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUiHv2TYzYpKA27kVHPgLEtE6mu50gAbxdCWmoTKRS_vD1DFaDvY8qGGuNROVgnhkQ_e-h_1o5qXpstfUkX4ZYd14ybSpVefJEgc4SCmD_3QZlg0G39mpZgU-3zpK-hNUSKN8DblM_CxpUy_44RRaRnmHfkme3YCvqrHxuS31t1Ix74kNP5SwZdydhJRHZ/s3513/Newsletter_V3-02.png', caption: 'Newsletter tháng 12 — Mặt 2' },
              { img: 'https://blogger.googleusercontent.com/img/a/AVvXsEgYq07G28WfNHZ16HwTsUkZhxcJ1YdoB3DCZu80rk8S89LW0V4PFv-F3diSuuQR6qAgBjXWVxBDABePmdcrlvxJMtwIkmmwKhRrQp53xdadNx85b-RPZaQEHv2v5Eu9p6CqK0vGNpMVjqg8_oRLyAJDYXE2ABdkY60Edu68z44ElhVvn9I0JHnNyeUrYiSy=w640-h255', caption: 'Mockup gấp 4 — Newsletter tháng 12' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDhDfrgWuRiSeLLVfwq6GOiKlaPmvzI5rpfTXupwFVnqzOe_LcuilqnzwEs7IX8K-vvo4PF9BL9JBrW2nazo4zZ_1wBeRMbz8Dr5kYXMuYl-8BpdV37CkVHPRLARTfUw8YiRpNNWiTd4dNKPPaV6sD3HKN9uZEAbFsQa3AdmBt7U2d0D8RsijQPyHjjepP/s3513/Newsletter_V2-01.png', caption: 'Newsletter tháng 1 — Mặt 1' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZ6OAbJu4JltEcj42DvtBCEBcbv_bvMgYnZlzoPZNTP3fhUEkLIJSJboXRzSYuYAlCFmqlfdNHJE5sg5-YeugIcYBNxYMeBEyUprUeq7aC6SxxmmJprylngwjzAZYA9Bm62Ft9lgBI2MRP7BVNhtUdMD2U4m3a1bXtuXo48114LwMKW4gJiXknj8d7zykK/s3513/Newsletter_V2-02.png', caption: 'Newsletter tháng 1 — Mặt 2' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBosEF_uQYmLQbEn0EcQhJ6hYdnq7y2bbwKft6eC9_Cdfq1NrlsLIishf0sQOd83o38NluByN68PeaB_tjMWDDRxYO_Tj-rrRZjONZ4suBcnmVdW9I_VdaPuODl38PBtqM4VN6X0zrsQw87XRK0V8E42q3hK1G6pTSmH24IuedqXBVscbm1usFZEWjH0X_/s3567/mockup_1.png', caption: 'Mockup gấp 4 — Newsletter tháng 1' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'tupperware_midautumn',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFZ6FazKCVF2HUiFNBQXSSxK9TvYKN_q4G_CH7KW7eaneHZQJfo1M5ewzW0gZY3yL45_jHbx92mBtXkhRbJoUG1OtuEdmDqhWcWunNCGKwzzavPMuM6FEwZ04Olh06y9MitKva8eqlLIM5K8Fqc8Qhy9hF0ZSYriAkbezSjCB0ePOeBOsX0YWE8bdinboV/w652-h183/Flyer_A6_Tupperware_V2-01.png',
            label: 'E-Newsletter',
            brand: 'Tupperware | Mid-Autumn Festival',
            color: 'from-orange-600 to-amber-900',
            deliverables: 'E-Newsletter • A6 Flyer',
            desc: 'Thiết kế E-newsletter và tờ rơi A6 chủ đề Trung Thu cho Tupperware.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFZ6FazKCVF2HUiFNBQXSSxK9TvYKN_q4G_CH7KW7eaneHZQJfo1M5ewzW0gZY3yL45_jHbx92mBtXkhRbJoUG1OtuEdmDqhWcWunNCGKwzzavPMuM6FEwZ04Olh06y9MitKva8eqlLIM5K8Fqc8Qhy9hF0ZSYriAkbezSjCB0ePOeBOsX0YWE8bdinboV/s6202/Flyer_A6_Tupperware_V2-01.png', caption: 'E-newsletter Trung Thu Tupperware — Mặt 1' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi7oSZvCpifA8U6Pd4juB9E976TcVW5GZls_qWoJGs1O22ucVKHTbGWMq2ZP3h-6qGTzahWfpIrWcVp-pZj1sc2wSICjZtkMB-X1hV9pYVAwqeTQGtkU6F2BTPqe_Jk-wvm3Tol1XY_QB2gonOXfBG8NZ8VURA70EKuenSdWieIc-Z4iTc5vrwUiVuF2aNm/s3102/Flyer_A6_Tupperware-02.png', caption: 'E-newsletter Trung Thu Tupperware — Mặt 2' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'enfa_brochure',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnaJob7Yn7imt0WZBbDgK3ZK7hvfjg0AeimAEYINAGUgdVj64coNdNRXOPrZoTiallw5YR3t3e7Nnt-YWUUQiGWrVXA8lmJwyDzSTA-7rKo04HkrXI6RRUnbpnkh18zZ7Kur2Q-w1c4mZnjxtQLXpwzk_4hOagaT-hlwof3WPE5xEdleZKvmdiSQzbrySI/w640-h458/mockup_1.jpg',
            label: 'Brochure',
            brand: 'ENFA A+ — Brochure',
            color: 'from-amber-600 to-yellow-900',
            deliverables: 'Brochure Design & 4 Mockups',
            desc: 'Thiết kế brochure và bộ phối cảnh mockup trình bày sản phẩm ENFA A+ (Opt 1, Opt 2, Opt 3 và phiên bản hoàn chỉnh Opt 4).',
            layout: 'opt3_hero4',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnaJob7Yn7imt0WZBbDgK3ZK7hvfjg0AeimAEYINAGUgdVj64coNdNRXOPrZoTiallw5YR3t3e7Nnt-YWUUQiGWrVXA8lmJwyDzSTA-7rKo04HkrXI6RRUnbpnkh18zZ7Kur2Q-w1c4mZnjxtQLXpwzk_4hOagaT-hlwof3WPE5xEdleZKvmdiSQzbrySI/s2100/mockup_1.jpg', caption: 'Opt 1 — Mockup 1' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibtDif6zkzY2-4lDdUivY9hROmKKLjpiyjCUP1naVJlaMPSyKBW0JP5m3hIemubOHNnqHq0lc_Q-6_-N_kY9Fr-nUKzhFU5J4HCRVMn3oZIM09UYPi7ryk-D1uKbYhKCbSC05o_mDoawqCWhsJh13Q2jb1aA585X4Wdg95D1fmwipZ3Wmw0h55E6yv5Wgj/s2100/mockup_2.jpg', caption: 'Opt 2 — Mockup 2' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBdw8P2rdwXtlE5ML4rf9SX8XwygtTTmQXLtA8UD5SX00CgzuM46M18X2lFCjVMsz-SVa4aXksFoZD00_9zrtoI7cSBn2AOFV-EOJpra_YK3CKD-ZVXmV65LSZNiOFfLrr35iOKtcWnVBszMcyblWQ2ecX-I7yAmgT478s3zCW2Vo4RS3M9JLzL4ux6tCg/s2100/mockup_3.jpg', caption: 'Opt 3 — Mockup 3' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjOgb7988kEhJrlF8xS8LkcFXgB_YvF6b2g1i-cyMvGFT1W_PaOCHI-I9_dRm3E-WH9k1GC6iEjUy8DDK0iciWkYl2OeyhQWQyWFC_TJEOTpEfIvxyUxAWXztXiZLuy-YuWDNe4932iZ0Y5-FRdsfbj3CtGqT5_X_IaXgcP3Z4cOGS570YZ_K63xyxc_412/s2100/mockup_4.jpg', caption: 'Opt 4 — Phiên bản lớn' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'jardiance',
            thumb: "./assets/img_055.jpg",
            label: 'Booklet • Flipbook',
            brand: 'Jardiance / Jardiance Duo',
            color: 'from-emerald-700 to-slate-900',
            deliverables: '12-Page Patient Guide • Interactive Flipbook',
            desc: 'Thiết kế cẩm nang tư vấn giữa bác sĩ và bệnh nhân tiểu đường/tim mạch với nét vẽ ấm áp, dễ hiểu.',
            flipbookId: 'jardiance',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'tupperware_blackfriday',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjX7gRprvmjLBo6dA4Tpc8dxST0An9v5sWtrQzkL1LVe-B5LnWp8BaseziKJcloJKPilSyvOeNxEx5OO6LiHy01yQIgLTLimd34vD3Hq0UtPBMRxX3Fw-xg8f-mVaI-j2mgVz5reko3gAGMMtpmPQqgtj9ImR1DddEDTNtL4Y73zLPAoyFSTA8wV3GJSXBj/w640-h152/BlackFriday_Flyer_A5cc_V4-01.png',
            label: 'E-Newsletter & Banner',
            brand: 'Tupperware | Black Friday',
            color: 'from-zinc-800 to-rose-950',
            deliverables: 'E-Newsletter • Banner • A5 Flyer',
            desc: 'Thiết kế E-newsletter, banner và tờ rơi A5 chiến dịch Black Friday cho Tupperware.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjX7gRprvmjLBo6dA4Tpc8dxST0An9v5sWtrQzkL1LVe-B5LnWp8BaseziKJcloJKPilSyvOeNxEx5OO6LiHy01yQIgLTLimd34vD3Hq0UtPBMRxX3Fw-xg8f-mVaI-j2mgVz5reko3gAGMMtpmPQqgtj9ImR1DddEDTNtL4Y73zLPAoyFSTA8wV3GJSXBj/s2518/BlackFriday_Flyer_A5cc_V4-01.png', caption: 'Tupperware Black Friday — Flyer/Banner 01' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgPkxhfSBBPflsRdYdArgDW9VhO0V85XZ_TspeG0Cgv334zaqYuOxZkjeSMRKjBNPtSOUWnrmh1Fa64QYucU8YUFDdGnbQNkuyr7xuU8n3y0VIUp_up_0JcAM1ba0xZHN3YQLNOs3zfyANBL05j_ON8vkxHlTmMzd4U7a0R2pZgES4hptVWNpEzaSZGa1Uj/s2518/BlackFriday_Flyer_A5cc_V4-02.png', caption: 'Tupperware Black Friday — Flyer/Banner 02' },
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5JJlSCfFAM2VYXwMNOEv9pu3HuB3ppCn_6DW7m4YN4Z38eRM22BFMiCYvTVWITPQgoQmD1ot15CdZjtw-3iTUIgQjbFXpF1YGktw6dBerBXcy7CzDj7pSzKVkfnF-f5vAdf3GgZGV2lxuM5KqOYC_FAL3dvwShX0tZGRETKEZtF1Wxq1kCAjepy3UHd-v/s596/BlackFriday_Flyer_A5cc_V4-03.png', caption: 'Tupperware Black Friday — Banner dọc 03' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'nhatvy',
            thumb: './assets/img_053.jpg',
            label: 'Catalogue • Flipbook',
            brand: 'Nhật Vy Premium Spa & Clinic',
            color: 'from-amber-600 to-stone-900',
            deliverables: '36-Page Catalogue • Interactive Flipbook',
            desc: 'Thiết kế và dàn trang catalogue 36 trang giới thiệu dịch vụ chăm sóc sắc đẹp cho Nhật Vy Premium Spa & Clinic.',
            flipbookId: 'nhatvy',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'nongtrangxanh',
            thumb: './assets/img_054.jpg',
            label: 'Brochure • Flipbook',
            brand: 'Nông Trang Xanh (Green Noen)',
            color: 'from-lime-600 to-emerald-900',
            deliverables: '12-Page Brochure • Interactive Flipbook',
            desc: 'Brochure 12 trang giới thiệu trang trại xanh tươi, sạch sẽ với bố cục ảnh thiên nhiên và thông tin dễ theo dõi.',
            flipbookId: 'nongtrangxanh',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'vmos',
            thumb: "./assets/img_056.webp",
            label: 'Brochure • Flipbook',
            brand: 'VMOS Trading & Services',
            color: 'from-sky-700 to-slate-900',
            deliverables: '12-Page Brochure • Interactive Flipbook',
            desc: 'Thiết kế brochure 12 trang giới thiệu giải pháp và dịch vụ thương mại cho VMOS Trading & Services.',
            flipbookId: 'vmos',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'congbinh',
            thumb: "./assets/img_057.webp",
            label: 'Company Profile • Flipbook',
            brand: 'Công Bình',
            color: 'from-amber-700 to-zinc-900',
            deliverables: '8-Page Company Profile • Interactive Flipbook',
            desc: 'Hồ sơ năng lực (Company Profile) 8 trang cho Doanh Nghiệp Tư Nhân Công Bình.',
            flipbookId: 'congbinh',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'kimsang',
            thumb: "./assets/img_058.webp",
            label: 'Company Profile • Flipbook',
            brand: 'Kim Sáng',
            color: 'from-emerald-600 to-zinc-900',
            deliverables: '8-Page Company Profile • Interactive Flipbook',
            desc: 'Hồ sơ năng lực (Company Profile) 8 trang cho Công ty Kim Sáng.',
            flipbookId: 'kimsang',
            highlights: [],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'zecchino',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnylgcCeuc0t8nn-LqlIpWBOQ6QuiUM-kaUzMlGj-nryeG1sRKP0O3cOBswzDSiA-KAUED5B4rVfrBzI2s20Ji89yrRGKkxwGYXrJDXvY484LoqjezUCdHjJmp45dttsRy5aUAc4UF2NfQ5F_TSTGb7nn3rZKSCVKb_IL-A_yMq4nt79rwTpE9_aH8hIPx/s800/Banner%20FB%20%20Cac%20tuyet%20chieu%20dam%20phan.jpg',
            label: 'Brochure',
            brand: 'Zecchino',
            color: 'from-indigo-700 to-slate-900',
            deliverables: 'Brochure & Key Visual',
            desc: 'Thiết kế ấn phẩm brochure & banner truyền thông cho Zecchino.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnylgcCeuc0t8nn-LqlIpWBOQ6QuiUM-kaUzMlGj-nryeG1sRKP0O3cOBswzDSiA-KAUED5B4rVfrBzI2s20Ji89yrRGKkxwGYXrJDXvY484LoqjezUCdHjJmp45dttsRy5aUAc4UF2NfQ5F_TSTGb7nn3rZKSCVKb_IL-A_yMq4nt79rwTpE9_aH8hIPx/s800/Banner%20FB%20%20Cac%20tuyet%20chieu%20dam%20phan.jpg', caption: 'Ấn phẩm Zecchino — Các tuyệt chiêu đàm phán' }
            ],
            hasCanva: false,
            canvaNote: ''
          },
          {
            id: 'enfa_cyclo',
            thumb: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIIlWUfvGNQ6WmZjpZ_MDDQvv8jo81mLVUaFANx8j9PDAP70_-EhGZ6xmPInz2poRR1OCRrROpnb39_126qZkMG3MNt_X_T499BqtiqFwbw3vG-uWHL6ung7aqbcdUjnhdBYI7tbJVdDeBrCouNdyeoPT-u9qfxOBhuyIDqu03yUMdm7thn4ejCIXD5L8o/w640-h450/mockup-Cyclo.png',
            label: 'Infographic & Folder',
            brand: 'ENFA A+ — Infographic & Folder',
            color: 'from-cyan-700 to-slate-900',
            deliverables: 'Infographic • Approved Email • Folder',
            desc: 'Thiết kế bộ ấn phẩm truyền thông y khoa gồm Infographic, Approved Email và Folder cho ENFA A+.',
            highlights: [
              { img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIIlWUfvGNQ6WmZjpZ_MDDQvv8jo81mLVUaFANx8j9PDAP70_-EhGZ6xmPInz2poRR1OCRrROpnb39_126qZkMG3MNt_X_T499BqtiqFwbw3vG-uWHL6ung7aqbcdUjnhdBYI7tbJVdDeBrCouNdyeoPT-u9qfxOBhuyIDqu03yUMdm7thn4ejCIXD5L8o/s2736/mockup-Cyclo.png', caption: 'Mockup Infographic, Approved Email & Folder ENFA A+' }
            ],
            hasCanva: false,
            canvaNote: ''
          }
        ]
      }
    };

// 3. Block Pages (Titles on top line, then line break into content; About Page 2+ in expanded screen)
    const BLOCK_PAGES = {
      about: [
        {
          expanded: false,
          html: `
            <div class="space-y-2 crt-text-sm">
              <div><span class="crt-badge crt-badge-about">ABOUT</span></div>
              <p class="font-bold text-[#fb923c]">Bíp bíp! Hello!</p>
              <p>Tôi là <span class="hl-about">Amber</span> - robot hướng dẫn viên. Nhiệm vụ hôm nay là giới thiệu đến bạn nhân vật chính –<br/><span class="hl-about">Lin Lynn (Bùi Thị Ngọc Linh)</span>.</p>
            </div>
          `
        },
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-about">ABOUT</span></div>
              <p class="hl-about">[ CHARACTER STATS ]</p>
              <div class="space-y-2.5">
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span class="hl-about">Education:</span> Đại học Nghệ thuật Huế – Chuyên ngành Thiết kế Đồ họa</p>
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg><span class="hl-about">Experience:</span> 10+ năm kinh nghiệm thiết kế đồ họa (từ 2013)</p>
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg><span class="hl-about">Specialization:</span> 9 năm kinh nghiệm trong lĩnh vực Pharmaceutical &amp; Healthcare</p>
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg><span class="hl-about">Main Weapons:</span> Photoshop, Illustrator, InDesign, AI Tools...</p>
              </div>
            </div>
          `
        },
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-about">ABOUT</span></div>
              <p class="hl-about">[ UNLOCKED SKILLS ]</p>
              <div class="space-y-2.5">
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span class="hl-about">Problem Detective</span> – Không dễ dàng bỏ qua một vấn đề khi chưa hiểu rõ nguyên nhân và bản chất.</p>
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/></svg><span class="hl-about">Complexity Crusher</span> – Chuyên xử lý những thứ rối rắm, biến chúng thành đơn giản và dễ hiểu.</p>
                <p><svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg><span class="hl-about">Visual Storyteller</span> – Biến thông tin, dữ liệu và ý tưởng thành những hình ảnh trực quan, sinh động và có chủ đích.</p>
                <p class="pt-1 text-amber-100/90">Lynn không thích làm mọi thứ phức tạp hơn cần thiết. Cô ấy thích hiểu đúng vấn đề, tìm ra cách giải quyết hợp lý và tạo nên những thiết kế vừa đẹp mắt vừa có mục đích.</p>
              </div>
            </div>
          `
        },
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-about">ABOUT</span></div>
              <p class="hl-about">[ HOW TO INTERACT ]</p>
              <div class="space-y-2">
                <p>• Bạn có nhiệm vụ mới?<br/><span class="hl-about">=&gt; Hãy gửi brief!</span></p>
                <p>• Bạn có feedback?<br/><span class="hl-about">=&gt; Cứ thoải mái gửi!</span></p>
                <p>Nhưng hãy nhớ kiểm tra giờ hoạt động trước khi triệu hồi nhân vật nhé. Lynn cũng có thanh năng lượng cần được hồi phục sau mỗi ngày làm việc. <svg viewBox="0 0 24 24" class="inline-ico hl-about" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg><span class="bat-wrap" title="Đang nạp năng lượng..."><svg viewBox="0 0 46 20" class="w-[2.4em] h-[1.05em]" fill="none" aria-label="Pin đang nạp"><rect x="1.5" y="2" width="38" height="16" rx="3.5" stroke="#fb923c" stroke-width="2.2"/><rect x="40.5" y="6.5" width="3.5" height="7" rx="1.2" fill="#fb923c"/><rect x="5" y="5.5" width="6.5" height="9" rx="1" fill="#fb923c" class="bat-s1"/><rect x="13" y="5.5" width="6.5" height="9" rx="1" fill="#fb923c" class="bat-s2"/><rect x="21" y="5.5" width="6.5" height="9" rx="1" fill="#fb923c" class="bat-s3"/><rect x="29" y="5.5" width="6.5" height="9" rx="1" fill="#fb923c" class="bat-s4"/></svg></span></p>
                <p class="pt-2"><span class="crt-badge crt-badge-about">SYSTEM MESSAGE:</span><br class="md:hidden"/> Cảm ơn bạn đã ghé qua. Hãy cùng tôi khám phá tiếp các tính năng khác nhé!</p>
              </div>
            </div>
          `
        }
      ],
      capability: [
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-capability">CAPABILITY</span></div>
              <p class="hl-capability">[ KỸ NĂNG &amp; PHẦN MỀM ]</p>
              <div class="space-y-2.5">
                <p><span class="hl-capability">Phần mềm chính:</span> Adobe Photoshop, Illustrator, InDesign, Corel Draw.</p>
                <p><span class="hl-capability">Phần mềm hỗ trợ:</span> Procreate, Capcut, Filmora, Canva.</p>
                <p><span class="hl-capability">Skills:</span> Vector Drawing, Digital Drawing, Sketching, Hand Drawing, Edit video (dạng cơ bản), Using Wacom, Làm việc độc lập &amp; phối hợp nhóm.</p>
              </div>
            </div>
          `
        },
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-capability">CAPABILITY</span></div>
              <p class="hl-capability">[ CÔNG TY ĐÃ HỢP TÁC ]</p>
              <div class="space-y-2">
                <p>• <span class="hl-capability">DRCOM (Employee &amp; Freelancer):</span> Social Banner, e-Detailing Aid (EDA), Approved Email, Printing Products, Logo, Concept...</p>
                <p>• <span class="hl-capability">TUPPERWARE (Freelancer):</span> E-brochure, Brochure, Leaflet...</p>
                <p>• <span class="hl-capability">AMOA (Freelancer - Wedding Events):</span> Design Moodboards, Draw &amp; build Party/Event Concept Perspectives, Sketch.</p>
                <p>• <span class="hl-capability">BEPHARCO (Employee):</span> Social media, Key visual, Printing products...<br/>• <span class="hl-capability">VAN HOA LAB (Freelancer):</span> EDA, Brochure &amp; các công ty in ấn khác (Logo, Brand Identity, Banner, Poster...).</p>
              </div>
            </div>
          `
        },
        {
          expanded: true,
          html: `
            <div class="space-y-3 crt-text-lg">
              <div><span class="crt-badge crt-badge-capability">CAPABILITY</span></div>
              <p class="hl-capability">[ NHÃN HÀNG ĐÃ ĐỒNG HÀNH ]</p>
              <div class="space-y-1.5">
                <p>• <span class="hl-capability">ABBOTT:</span> Duphaton, Similac, Trade, Bio Gaia, Prosure</p>
                <p>• <span class="hl-capability">NESTLÉ:</span> Nan, Lactogen, Cerelac, Boost Optimum</p>
                <p>• <span class="hl-capability">BOEHRINGER INGELHEIM:</span> Jardiance, Trajenta, Glyxambi, Ofev, Vaxxitek, Giotrif, Spiolto, Sifrol</p>
                <p>• <span class="hl-capability">SANOFI:</span> Lovenox, Tavanic, Plavix, Phosphalugel, Approvel, Transtal</p>
                <p>• <span class="hl-capability">TAKEDA, BAYER, MEAD JOHNSON, MUNDIPHARMA, SANTEN, VINAMILK (Sure Diecerna), ZUELLIG</span></p>
              </div>
            </div>
          `
        }
      ],
      contact: [
        {
          expanded: false,
          html: `
            <div class="space-y-2 crt-text-sm">
              <div><span class="crt-badge crt-badge-contact">CONTACT</span></div>
              <p class="font-bold text-white flex items-center gap-1.5">
                <span>Call Lynn maybe</span>
                <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
              </p>
              <p style="transform: translateY(3px);"><span class="hl-contact"><svg viewBox="0 0 24 24" class="inline-ico" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>LinLynn.90@gmail.com</span></p>
              <p><span class="hl-contact"><svg viewBox="0 0 24 24" class="inline-ico" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>0708 150 290</span></p>
            </div>
          `
        },
        {
          expanded: false,
          html: `
            <div class="space-y-2 crt-text-sm">
              <div><span class="crt-badge crt-badge-contact">CONTACT</span></div>
              <p>Sao chép nhanh Email bên dưới hoặc ghé thăm <span class="hl-contact">Triển lãm Rừng Xanh</span> ở thanh bên dưới.</p>
              <button onclick="copyContact('LinLynn.90@gmail.com')" class="rounded bg-[#fb7185] px-3 py-1.5 text-xs font-bold text-[#1f1204] hover:brightness-110">
                Sao chép Email: LinLynn.90@gmail.com
              </button>
            </div>
          `
        }
      ]
    };

    const MOB_CONTACT_PAGES = [
      {
        expanded: false,
        html: `
          <div class="h-full flex flex-col justify-between crt-text-sm">
            <div class="space-y-2">
              <div><span class="crt-badge crt-badge-contact">CONTACT</span></div>
              <p class="font-bold text-white flex items-center gap-1.5 leading-tight">
                <span>Call Lynn maybe</span>
                <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
              </p>
              <p class="leading-tight"><span class="hl-contact"><svg viewBox="0 0 24 24" class="inline-ico" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>LinLynn.90@gmail.com</span></p>
              <p class="leading-tight"><span class="hl-contact"><svg viewBox="0 0 24 24" class="inline-ico" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>0708 150 290</span></p>
            </div>
            <div class="pt-2 border-t-2 border-[#fb7185]/65 space-y-2 pb-1">
              <p class="text-[11px] text-amber-100/90 leading-snug">Sao chép nhanh Email bên dưới hoặc ghé thăm <span class="hl-contact">Triển lãm Rừng Xanh</span> ở thanh bên dưới.</p>
              <button onclick="copyContact('LinLynn.90@gmail.com')" class="rounded bg-[#fb7185] px-2.5 py-1.5 text-[11px] font-bold text-[#1f1204] hover:brightness-110">
                Sao chép Email: LinLynn.90@gmail.com
              </button>
            </div>
          </div>
        `
      }
    ];

const FLIPBOOK_PAGES = {"nhatvy": ["./assets/img_073.jpg", "./assets/img_074.jpg", "./assets/img_075.jpg", "./assets/img_076.jpg", "./assets/img_077.jpg", "./assets/img_078.jpg", "./assets/img_079.jpg", "./assets/img_080.jpg", "./assets/img_081.jpg", "./assets/img_082.jpg", "./assets/img_083.jpg", "./assets/img_084.jpg", "./assets/img_085.jpg", "./assets/img_086.jpg", "./assets/img_087.jpg", "./assets/img_088.jpg", "./assets/img_089.jpg", "./assets/img_090.jpg", "./assets/img_091.jpg", "./assets/img_092.jpg", "./assets/img_093.jpg", "./assets/img_094.jpg", "./assets/img_095.jpg", "./assets/img_096.jpg", "./assets/img_097.jpg", "./assets/img_098.jpg", "./assets/img_099.jpg", "./assets/img_100.jpg", "./assets/img_101.jpg", "./assets/img_102.jpg", "./assets/img_103.jpg", "./assets/img_104.jpg", "./assets/img_105.jpg", "./assets/img_106.jpg", "./assets/img_107.jpg", "./assets/img_108.jpg"], "nongtrangxanh": ["./assets/img_109.jpg", "./assets/img_110.jpg", "./assets/img_111.jpg", "./assets/img_112.jpg", "./assets/img_113.jpg", "./assets/img_114.jpg", "./assets/img_115.jpg", "./assets/img_116.jpg", "./assets/img_117.jpg", "./assets/img_118.jpg", "./assets/img_119.jpg", "./assets/img_120.jpg"], "jardiance": ["./assets/img_121.jpg", "./assets/img_122.jpg", "./assets/img_123.jpg", "./assets/img_124.jpg", "./assets/img_125.jpg", "./assets/img_126.jpg", "./assets/img_127.jpg", "./assets/img_128.jpg", "./assets/img_129.jpg", "./assets/img_130.jpg", "./assets/img_131.jpg", "./assets/img_132.jpg"], "vmos": ["./assets/img_133.jpg", "./assets/img_134.jpg", "./assets/img_135.jpg", "./assets/img_136.jpg", "./assets/img_137.jpg", "./assets/img_138.jpg", "./assets/img_139.jpg", "./assets/img_140.jpg", "./assets/img_141.jpg", "./assets/img_142.jpg", "./assets/img_143.jpg", "./assets/img_144.jpg"], "congbinh": ["./assets/img_145.jpg", "./assets/img_146.jpg", "./assets/img_147.jpg", "./assets/img_148.jpg", "./assets/img_149.jpg", "./assets/img_150.jpg", "./assets/img_151.jpg", "./assets/img_152.jpg"], "kimsang": ["./assets/img_153.jpg", "./assets/img_154.jpg", "./assets/img_155.jpg", "./assets/img_156.jpg", "./assets/img_157.jpg", "./assets/img_158.jpg", "./assets/img_159.jpg", "./assets/img_160.jpg"], "tupperware_ebrochure": ["./assets/img_161.jpg", "./assets/img_162.jpg", "./assets/img_163.jpg", "./assets/img_164.jpg", "./assets/img_165.jpg", "./assets/img_166.jpg", "./assets/img_167.jpg", "./assets/img_168.jpg", "./assets/img_169.jpg", "./assets/img_170.jpg", "./assets/img_171.jpg", "./assets/img_172.jpg", "./assets/img_173.jpg", "./assets/img_174.jpg", "./assets/img_175.jpg", "./assets/img_176.jpg"]};