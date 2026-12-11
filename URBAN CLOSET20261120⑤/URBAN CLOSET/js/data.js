// URBAN CLOSET - 商品データベース
const PRODUCTS_DATA = [
  {
    id: 1,
    name: "オーバーサイズTシャツ",
    enName: "Oversized Minimal T-Shirt",
    category: "TOPS",
    price: 6500,
    isNew: true,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "White", hex: "#F3F4F6" },
      { name: "Gray", hex: "#9CA3AF" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "極細番手のコンパクトヤーンを高密度に編み立てた、シルキーな肌触りのオーバーサイズTシャツ。無駄を極限まで削ぎ落としたボックスシルエットが、都市生活における洗練された日常着を演出します。ユニセックスで着用可能な計算されたドロップショルダー設計です。",
    details: [
      "素材：コットン 100% (超長綿)",
      "シルエット：リラックスフィット / ボックスカット",
      "原産国：日本（新潟県製）",
      "洗濯：洗濯機洗い可能（ネット使用推奨）"
    ],
    sizeGuide: [
      { size: "S", length: "69cm", width: "56cm", shoulder: "52cm", sleeve: "23cm" },
      { size: "M", length: "72cm", width: "59cm", shoulder: "54cm", sleeve: "24cm" },
      { size: "L", length: "75cm", width: "62cm", shoulder: "56cm", sleeve: "25cm" },
      { size: "XL", length: "78cm", width: "65cm", shoulder: "58cm", sleeve: "26cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 2,
    name: "ワイドテーパードパンツ",
    enName: "Wide Tapered Slacks",
    category: "BOTTOMS",
    price: 12000,
    isNew: true,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Gray", hex: "#6B7280" },
      { name: "Dark Navy", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "腰回りに程よいゆとりを持たせつつ、裾に向かって緩やかに絞り込んだモダンなワイドテーパードスラックス。上品なドレープ感とストレッチ性を両立させたウールライクファブリックを採用し、デイリーからオケージョンまでシームレスに着用いただけます。",
    details: [
      "素材：ポリエステル 68% / レーヨン 28% / ポリウレタン 4%",
      "仕様：ベルトループあり / 内側ドローストリング仕様",
      "原産国：日本",
      "洗濯：手洗いまたはドライクリーニング"
    ],
    sizeGuide: [
      { size: "S", length: "96cm", width: "74cm", shoulder: "34cm", sleeve: "18.5cm" },
      { size: "M", length: "99cm", width: "78cm", shoulder: "35cm", sleeve: "19.5cm" },
      { size: "L", length: "102cm", width: "82cm", shoulder: "36cm", sleeve: "20.5cm" },
      { size: "XL", length: "105cm", width: "86cm", shoulder: "37cm", sleeve: "21.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 3,
    name: "リネンシャツ",
    enName: "French Linen Relaxed Shirt",
    category: "TOPS",
    price: 9800,
    isNew: true,
    colors: [
      { name: "White", hex: "#F8FAFC" },
      { name: "Sand Beige", hex: "#D1D5DB" },
      { name: "Black", hex: "#111111" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "厳選されたフレンチリネンを贅沢に使用し、洗いざらしのような自然な風合いに仕上げた長袖シャツ。清涼感のある通気性と、着用を重ねるごとに体に馴染むしなやかさが特徴です。一枚着はもちろん、羽織りとしても活躍します。",
    details: [
      "素材：フレンチリネン 100%",
      "ボタン：天然貝ボタン",
      "原産国：日本",
      "洗濯：洗濯機洗い可能（中性洗剤・弱水流推奨）"
    ],
    sizeGuide: [
      { size: "S", length: "72cm", width: "54cm", shoulder: "48cm", sleeve: "59cm" },
      { size: "M", length: "75cm", width: "57cm", shoulder: "50cm", sleeve: "60.5cm" },
      { size: "L", length: "78cm", width: "60cm", shoulder: "52cm", sleeve: "62cm" },
      { size: "XL", length: "81cm", width: "63cm", shoulder: "54cm", sleeve: "63.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 4,
    name: "コーチジャケット",
    enName: "Urban Minimal Coach Jacket",
    category: "OUTERWEAR",
    price: 18000,
    isNew: true,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Charcoal", hex: "#4B5563" },
      { name: "Light Gray", hex: "#D1D5DB" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "ストリートカルチャーのアイコンであるコーチジャケットを、無駄のないソリッドなデザインで再解釈。撥水透湿機能を備えたマットな高機能タスランナイロンを使用。裾のドローコードでシルエットの変化を楽しめます。",
    details: [
      "表地：ナイロン 100%（撥水コーティング）",
      "裏地：ポリエステル 100%（吸汗速乾メッシュ）",
      "原産国：日本",
      "洗濯：手洗い推奨"
    ],
    sizeGuide: [
      { size: "S", length: "68cm", width: "58cm", shoulder: "50cm", sleeve: "61cm" },
      { size: "M", length: "71cm", width: "61cm", shoulder: "52cm", sleeve: "62.5cm" },
      { size: "L", length: "74cm", width: "64cm", shoulder: "54cm", sleeve: "64cm" },
      { size: "XL", length: "77cm", width: "67cm", shoulder: "56cm", sleeve: "65.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 5,
    name: "クロップドフーディ",
    enName: "Cropped Boxy Hoodie",
    category: "TOPS",
    price: 11000,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Heather Gray", hex: "#9CA3AF" },
      { name: "Chalk White", hex: "#F3F4F6" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "絶妙なショート丈と立体的なフード立ちにこだわったプルオーバーフーディ。ヘビーウェイトな裏毛コットンスウェット生地を用い、レイヤードスタイルに最適なバランスを構築しました。性別を問わずスマートに着こなせる一着です。",
    details: [
      "素材：コットン 100%（裏毛・14ozヘビーオンス）",
      "リブ部分：コットン 95% / ポリウレタン 5%",
      "原産国：日本",
      "洗濯：洗濯機洗い可能"
    ],
    sizeGuide: [
      { size: "S", length: "61cm", width: "59cm", shoulder: "55cm", sleeve: "57cm" },
      { size: "M", length: "64cm", width: "62cm", shoulder: "57cm", sleeve: "58.5cm" },
      { size: "L", length: "67cm", width: "65cm", shoulder: "59cm", sleeve: "60cm" },
      { size: "XL", length: "70cm", width: "68cm", shoulder: "61cm", sleeve: "61.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 6,
    name: "カーゴパンツ",
    enName: "Streamline Cargo Trousers",
    category: "BOTTOMS",
    price: 14500,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Slate Gray", hex: "#4B5563" },
      { name: "Olive", hex: "#374151" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "ミリタリーの武骨さを削ぎ落とし、フラットなポケットディテールと洗練されたストレートシルエットで仕上げた現代のカーゴパンツ。ハリのあるリップストップ素材が美しい陰影を生み出します。",
    details: [
      "素材：コットン 60% / ナイロン 40% (高密度リップストップ)",
      "仕様：マチ無しシームポケット / 裾アジャスタブルコード",
      "原産国：日本",
      "洗濯：洗濯機洗い可能"
    ],
    sizeGuide: [
      { size: "S", length: "98cm", width: "76cm", shoulder: "33cm", sleeve: "21cm" },
      { size: "M", length: "101cm", width: "80cm", shoulder: "34cm", sleeve: "22cm" },
      { size: "L", length: "104cm", width: "84cm", shoulder: "35cm", sleeve: "23cm" },
      { size: "XL", length: "107cm", width: "88cm", shoulder: "36cm", sleeve: "24cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 7,
    name: "ドローストリングバッグ",
    enName: "Leather Drawstring Minimal Bag",
    category: "ACCESSORIES",
    price: 5500,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Ivory", hex: "#E5E7EB" },
      { name: "Gray", hex: "#9CA3AF" }
    ],
    sizes: ["FREE"],
    description: "しなやかなヴィーガンレザーを使用した巾着型のミニマルショルダーバッグ。スマートフォンやウォレット、鍵など都市生活に必要な必需品をコンパクトに収納可能。ストラップの結び目で長さ調整が容易です。",
    details: [
      "素材：合成皮革（マットマイクロファイバーレザー）",
      "サイズ：H 24cm × W 19cm × D 6cm",
      "原産国：日本",
      "仕様：内側オープンポケット×1"
    ],
    sizeGuide: [
      { size: "FREE", length: "24cm", width: "19cm", shoulder: "6cm", sleeve: "120cm(調整可)" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 8,
    name: "ステンカラーコート",
    enName: "Over Balmacaan Coat",
    category: "OUTERWEAR",
    price: 28000,
    isNew: true,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Heather Charcoal", hex: "#374151" },
      { name: "Taupe Beige", hex: "#9CA3AF" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "美しいドレープと立体的なAラインシルエットを描くミニマルなステンカラーコート。高密度ギャバジン生地に撥水加工を施し、雨や風をシャットアウトしながら上品な佇まいを保ちます。比翼仕立てですっきりとしたフロントデザイン。",
    details: [
      "表地：ポリエステル 70% / コットン 30% (高密度ギャバジン)",
      "裏地：キュプラ 100%",
      "原産国：日本",
      "洗濯：ドライクリーニング"
    ],
    sizeGuide: [
      { size: "S", length: "108cm", width: "63cm", shoulder: "ラグラン", sleeve: "84cm" },
      { size: "M", length: "112cm", width: "66cm", shoulder: "ラグラン", sleeve: "86.5cm" },
      { size: "L", length: "116cm", width: "69cm", shoulder: "ラグラン", sleeve: "89cm" },
      { size: "XL", length: "120cm", width: "72cm", shoulder: "ラグラン", sleeve: "91.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 9,
    name: "リブニットベスト",
    enName: "Wide Ribbed Knit Vest",
    category: "TOPS",
    price: 8800,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Ivory", hex: "#F3F4F6" },
      { name: "Gray", hex: "#6B7280" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "深めのVネックラインと太めのワイドリブ編みがアクセントになったニットベスト。ドライタッチなコットンアクリル混紡糸を使用し、季節の変わり目のレイヤードに重宝します。シャツやロンTとの相性抜群です。",
    details: [
      "素材：コットン 60% / アクリル 40%",
      "編地：7ゲージ ワイド両畦編み",
      "原産国：日本",
      "洗濯：手洗い可能（平干し推奨）"
    ],
    sizeGuide: [
      { size: "S", length: "64cm", width: "54cm", shoulder: "47cm", sleeve: "-" },
      { size: "M", length: "67cm", width: "57cm", shoulder: "49cm", sleeve: "-" },
      { size: "L", length: "70cm", width: "60cm", shoulder: "51cm", sleeve: "-" },
      { size: "XL", length: "73cm", width: "63cm", shoulder: "53cm", sleeve: "-" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 10,
    name: "ナイロンショーツ",
    enName: "Active City Nylon Shorts",
    category: "BOTTOMS",
    price: 7200,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Dark Gray", hex: "#4B5563" },
      { name: "Ecru", hex: "#E5E7EB" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "水陸両用でアクティブな都市移動を快適にする機能性ナイロンショーツ。ワッシャー加工を施したマットな質感で、スポーティすぎない上品な佇まい。ウエストはゴムとドローコードでストレスフリーな履き心地です。",
    details: [
      "素材：ナイロン 100%（耐久撥水加工）",
      "仕様：ウエストゴム・内紐 / メッシュポケットライニング",
      "原産国：日本",
      "洗濯：洗濯機洗い可能"
    ],
    sizeGuide: [
      { size: "S", length: "44cm", width: "72cm", shoulder: "31cm", sleeve: "16cm" },
      { size: "M", length: "46cm", width: "76cm", shoulder: "32cm", sleeve: "17cm" },
      { size: "L", length: "48cm", width: "80cm", shoulder: "33cm", sleeve: "18cm" },
      { size: "XL", length: "50cm", width: "84cm", shoulder: "34cm", sleeve: "19cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 11,
    name: "ロゴキャップ",
    enName: "Low Profile Logo Cap",
    category: "ACCESSORIES",
    price: 4800,
    isNew: false,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Slate Gray", hex: "#4B5563" },
      { name: "Off White", hex: "#F3F4F6" }
    ],
    sizes: ["FREE"],
    description: "浅めのクラウンとカーブバイザーが特徴のロープロファイルキャップ。フロントには同色糸でさりげなくブランドロゴの頭文字を刺繍。バックのレザーストラップとアジャスター金具がミニマルな高級感を醸し出します。",
    details: [
      "本体：コットン 100%（ウォッシュドツイル）",
      "ベルト：牛革（カウレザー）",
      "原産国：日本",
      "サイズ：頭周り 55〜61cm（調整可）"
    ],
    sizeGuide: [
      { size: "FREE", length: "高さ 11cm", width: "つば 7cm", shoulder: "頭周り 55-61cm", sleeve: "-" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  },
  {
    id: 12,
    name: "レイヤードロンT",
    enName: "Heavyweight Layered Long-Sleeve",
    category: "TOPS",
    price: 7800,
    isNew: true,
    colors: [
      { name: "White / Gray", hex: "#F3F4F6" },
      { name: "Black / Black", hex: "#111111" },
      { name: "Charcoal / Mist", hex: "#6B7280" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "裾と袖口からわずかにインナーが覗くように設計されたフェイクレイヤード長袖カットソー。1枚羽織るだけで計算されたスタイリングが完成する便利な逸品。首元のリブはヨレにくいバインダーネック仕様です。",
    details: [
      "素材：コットン 100% (天竺度詰め編み)",
      "仕様：裾・袖先フェイクレイヤードディテール",
      "原産国：日本",
      "洗濯：洗濯機洗い可能"
    ],
    sizeGuide: [
      { size: "S", length: "71cm", width: "55cm", shoulder: "50cm", sleeve: "60cm" },
      { size: "M", length: "74cm", width: "58cm", shoulder: "52cm", sleeve: "61.5cm" },
      { size: "L", length: "77cm", width: "61cm", shoulder: "54cm", sleeve: "63cm" },
      { size: "XL", length: "80cm", width: "64cm", shoulder: "56cm", sleeve: "64.5cm" }
    ],
    images: {
      main: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
      hover: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80"
      ]
    }
  }
];

// ルックブック画像データ (8〜10枚)
const LOOKBOOK_DATA = [
  {
    id: 1,
    title: "LOOK 01 - SILENCE IN CITY",
    subtitle: "Over Balmacaan Coat & Wide Tapered Slacks",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    aspect: "tall"
  },
  {
    id: 2,
    title: "LOOK 02 - GEOMETRIC MONOCHROME",
    subtitle: "Oversized Minimal T-Shirt & Cargo Trousers",
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
    aspect: "normal"
  },
  {
    id: 3,
    title: "LOOK 03 - DRIFTING LINEN",
    subtitle: "French Linen Relaxed Shirt",
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=85",
    aspect: "tall"
  },
  {
    id: 4,
    title: "LOOK 04 - URBAN UTILITY",
    subtitle: "Minimal Coach Jacket & Leather Bag",
    src: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85",
    aspect: "wide"
  },
  {
    id: 5,
    title: "LOOK 05 - SOFT STRUCTURE",
    subtitle: "Wide Ribbed Knit Vest & Minimal Slacks",
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    aspect: "tall"
  },
  {
    id: 6,
    title: "LOOK 06 - ARCHITECTURAL SILHOUETTE",
    subtitle: "Cropped Boxy Hoodie & Active Shorts",
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    aspect: "normal"
  },
  {
    id: 7,
    title: "LOOK 07 - THE ESSENTIAL ESSENCE",
    subtitle: "Layered Long-Sleeve & Low Profile Cap",
    src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=85",
    aspect: "normal"
  },
  {
    id: 8,
    title: "LOOK 08 - CONTEMPORARY TRANQUILITY",
    subtitle: "Full Spring Wardrobe Ensemble",
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85",
    aspect: "wide"
  },
  {
    id: 9,
    title: "LOOK 09 - MODERN GENDERLESS",
    subtitle: "Balmacaan Coat in Noir",
    src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    aspect: "tall"
  }
];
