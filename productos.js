const productos = [

    {
        id:1,
        nombre:"ASUS TUF Gaming F15 FX507ZC4",
        categoria:"Laptops",
        precio:23999,
        descuento:15,
        imagen:"asus-tuf.jpg",
        descripcion:"Laptop gamer con procesador Intel Core i5, gráficos NVIDIA GeForce RTX y alto rendimiento para juegos y trabajo."
    },

    {
        id:2,
        nombre:"Samsung Odyssey G5 27 pulgadas",
        categoria:"Monitores",
        precio:8999,
        descuento:10,
        imagen:"samsung-odyssey-g5.jpg",
        descripcion:"Monitor gaming curvo con resolución QHD, alta frecuencia de actualización y tecnología AMD FreeSync."
    },

    {
        id:3,
        nombre:"HyperX Cloud II Wireless",
        categoria:"Audio",
        precio:2499,
        descuento:5,
        imagen:"hyperx-cloud-ii.jpg",
        descripcion:"Audífonos gamer inalámbricos con sonido envolvente 7.1 y micrófono con cancelación de ruido."
    },

    {
        id:4,
        nombre:"Redragon Kumara K552 RGB",
        categoria:"Periféricos",
        precio:1299,
        descuento:8,
        imagen:"redragon-k552.jpg",
        descripcion:"Teclado mecánico compacto con iluminación RGB y switches diseñados para gaming."
    },

    {
        id:5,
        nombre:"Logitech G502 HERO",
        categoria:"Periféricos",
        precio:1799,
        descuento:10,
        imagen:"logitech-g502.jpg",
        descripcion:"Mouse gaming de alta precisión con sensor HERO, botones programables y peso ajustable."
    },

    {
        id:6,
        nombre:"Lenovo Legion 5 15ACH6",
        categoria:"Laptops",
        precio:28999,
        descuento:12,
        imagen:"lenovo-legion-5.webp",
        descripcion:"Laptop gamer con procesador AMD Ryzen 5, gráficos NVIDIA GeForce RTX y pantalla de alta frecuencia para juegos y entretenimiento."
    },

    {
        id:7,
        nombre:"HP Victus 15 Gaming",
        categoria:"Laptops",
        precio:24999,
        descuento:10,
        imagen:"hp-victus-15.jpg",
        descripcion:"Laptop gaming con procesador Intel Core i5, gráficos NVIDIA GeForce RTX y pantalla Full HD de 15.6 pulgadas."
    },

    {
        id:8,
        nombre:"Acer Nitro V 15",
        categoria:"Laptops",
        precio:22999,
        descuento:8,
        imagen:"acer-nitro-v15.webp",
        descripcion:"Laptop gamer de alto rendimiento con procesador Intel Core i5, gráficos NVIDIA y sistema de refrigeración optimizado."
    },

    {
        id:9,
        nombre:"ASUS ROG Strix G16",
        categoria:"Laptops",
        precio:35999,
        descuento:15,
        imagen:"asus-rog-strix-g16.webp",
        descripcion:"Laptop gaming de alto rendimiento con procesador Intel Core i7, gráficos NVIDIA GeForce RTX y pantalla de 16 pulgadas."
    },

    {
        id:10,
        nombre:"MSI Katana 15",
        categoria:"Laptops",
        precio:31999,
        descuento:10,
        imagen:"msi-katana-15.jpg",
        descripcion:"Laptop gamer equipada con procesador Intel Core i7, gráficos NVIDIA GeForce RTX y pantalla Full HD de alta frecuencia."
    },

    {
        id:11,
        nombre:"LG UltraGear 27GN800-B",
        categoria:"Monitores",
        precio:10499,
        descuento:12,
        imagen:"lg-ultragear-27gn800.webp",
        descripcion:"Monitor gaming de 27 pulgadas con resolución QHD, frecuencia de 144 Hz y tecnología AMD FreeSync Premium."
    },

    {
        id:12,
        nombre:"ASUS TUF Gaming VG249Q1A",
        categoria:"Monitores",
        precio:6999,
        descuento:8,
        imagen:"asus-tuf-vg249q1a.jpg",
        descripcion:"Monitor gaming Full HD de 24 pulgadas con frecuencia de actualización de 165 Hz y tecnología Adaptive-Sync."
    },

    {
        id:13,
        nombre:"AOC C24G2 24 pulgadas",
        categoria:"Monitores",
        precio:6499,
        descuento:10,
        imagen:"aoc-c24g2.jpg",
        descripcion:"Monitor gaming curvo Full HD de 24 pulgadas con frecuencia de 165 Hz y respuesta rápida para juegos competitivos."
    },

    {
        id:14,
        nombre:"Gigabyte G27Q 27 pulgadas",
        categoria:"Monitores",
        precio:9999,
        descuento:7,
        imagen:"gigabyte-g27q.webp",
        descripcion:"Monitor gaming de 27 pulgadas con resolución QHD, frecuencia de 144 Hz y excelente reproducción de colores."
    },

    {
        id:15,
        nombre:"MSI G2412 24 pulgadas",
        categoria:"Monitores",
        precio:6799,
        descuento:5,
        imagen:"msi-g2412.jpg",
        descripcion:"Monitor gaming Full HD de 24 pulgadas con panel de alta velocidad y frecuencia de actualización de 170 Hz."
    },

        {
        id:16,
        nombre:"Sony WH-1000XM5",
        categoria:"Audio",
        precio:9499,
        descuento:10,
        imagen:"sony-wh-1000xm5.avif",
        descripcion:"Audífonos inalámbricos premium con cancelación activa de ruido, sonido de alta calidad y batería de larga duración."
    },

    {
        id:17,
        nombre:"JBL Tune 760NC",
        categoria:"Audio",
        precio:2999,
        descuento:8,
        imagen:"jbl-tune-760nc.avif",
        descripcion:"Audífonos inalámbricos con cancelación activa de ruido, sonido potente y batería de larga duración."
    },

    {
        id:18,
        nombre:"Logitech G733 Lightspeed",
        categoria:"Audio",
        precio:3999,
        descuento:12,
        imagen:"logitech-g733.jpg",
        descripcion:"Audífonos gamer inalámbricos con iluminación RGB, sonido envolvente y micrófono desmontable."
    },

    {
        id:19,
        nombre:"Razer BlackShark V2",
        categoria:"Audio",
        precio:2799,
        descuento:10,
        imagen:"razer-blackshark-v2.jpg",
        descripcion:"Audífonos gaming con sonido envolvente, micrófono con cancelación de ruido y almohadillas cómodas."
    },

    {
        id:20,
        nombre:"SteelSeries Arctis Nova 7",
        categoria:"Audio",
        precio:5499,
        descuento:7,
        imagen:"steelseries-arctis-nova-7.jpg",
        descripcion:"Audífonos gamer inalámbricos con audio de alta calidad, micrófono retráctil y conectividad multiplataforma."
    },

    {
        id:21,
        nombre:"Logitech G Pro X Superlight",
        categoria:"Periféricos",
        precio:4299,
        descuento:10,
        imagen:"logitech-g-pro-x-superlight.jpg",
        descripcion:"Mouse gaming inalámbrico ultraligero con sensor HERO de alta precisión y diseño optimizado para competición."
    },

    {
        id:22,
        nombre:"Razer DeathAdder V2",
        categoria:"Periféricos",
        precio:1999,
        descuento:8,
        imagen:"razer-deathadder-v2.jpg",
        descripcion:"Mouse gaming ergonómico con sensor óptico de alta precisión y botones programables."
    },

    {
        id:23,
        nombre:"Corsair K70 RGB Pro",
        categoria:"Periféricos",
        precio:4999,
        descuento:12,
        imagen:"corsair-k70-rgb-pro.jpg",
        descripcion:"Teclado mecánico gaming con iluminación RGB, estructura resistente y switches de respuesta rápida."
    },

    {
        id:24,
        nombre:"Razer BlackWidow V3",
        categoria:"Periféricos",
        precio:3999,
        descuento:10,
        imagen:"razer-blackwidow-v3.webp",
        descripcion:"Teclado mecánico gaming con iluminación RGB, switches mecánicos y controles multimedia dedicados."
    },

    {
        id:25,
        nombre:"Logitech G213 Prodigy",
        categoria:"Periféricos",
        precio:1799,
        descuento:5,
        imagen:"logitech-g213.jpg",
        descripcion:"Teclado gaming resistente con iluminación RGB, teclas multimedia y respuesta rápida para juegos."
    },

        {
        id:26,
        nombre:"Apple MacBook Air M2",
        categoria:"Laptops",
        precio:29999,
        descuento:8,
        imagen:"macbook-air-m2.webp",
        descripcion:"Laptop delgada y ligera con chip Apple M2, pantalla Retina de 13.6 pulgadas y excelente autonomía."
    },

    {
        id:27,
        nombre:"Dell G15 Gaming",
        categoria:"Laptops",
        precio:27999,
        descuento:10,
        imagen:"dell-g15.jpg",
        descripcion:"Laptop gamer con procesador Intel Core i5, gráficos NVIDIA GeForce RTX y sistema de refrigeración de alto rendimiento."
    },

    {
        id:28,
        nombre:"Lenovo IdeaPad Gaming 3",
        categoria:"Laptops",
        precio:23999,
        descuento:7,
        imagen:"lenovo-ideapad-gaming-3.webp",
        descripcion:"Laptop gaming con procesador AMD Ryzen, gráficos NVIDIA y pantalla Full HD diseñada para juegos y productividad."
    },

    {
        id:29,
        nombre:"Samsung Galaxy A55 5G",
        categoria:"Móviles",
        precio:11999,
        descuento:10,
        imagen:"samsung-galaxy-a55.jpg",
        descripcion:"Smartphone 5G con pantalla Super AMOLED, cámara de alta resolución, gran autonomía y diseño moderno."
    },

    {
        id:30,
        nombre:"HP Pavilion 15",
        categoria:"Laptops",
        precio:18999,
        descuento:10,
        imagen:"hp-pavilion-15.jpg",
        descripcion:"Laptop para productividad y entretenimiento con procesador Intel Core, almacenamiento SSD y pantalla Full HD."
    },

    {
        id:31,
        nombre:"Razer Basilisk V3",
        categoria:"Periféricos",
        precio:2499,
        descuento:8,
        imagen:"razer-basilisk-v3.webp",
        descripcion:"Mouse gaming ergonómico con iluminación RGB, sensor de alta precisión y múltiples botones programables."
    },

    {
        id:32,
        nombre:"Corsair Harpoon RGB Pro",
        categoria:"Periféricos",
        precio:1299,
        descuento:5,
        imagen:"corsair-harpoon-rgb-pro.jpg",
        descripcion:"Mouse gaming ligero con sensor óptico preciso, iluminación RGB y seis botones programables."
    },

    {
        id:33,
        nombre:"HyperX Alloy Origins Core",
        categoria:"Periféricos",
        precio:2999,
        descuento:10,
        imagen:"hyperx-alloy-origins-core.avif",
        descripcion:"Teclado mecánico compacto con iluminación RGB, estructura de aluminio y switches mecánicos de respuesta rápida."
    },

    {
        id:34,
        nombre:"iPhone 15",
        categoria:"Móviles",
        precio:19999,
        descuento:8,
        imagen:"iphone-15.jpg",
        descripcion:"Smartphone de Apple con pantalla Super Retina XDR, cámara avanzada, chip A16 Bionic y diseño elegante."
    },

    {
        id:35,
        nombre:"Razer Huntsman Mini",
        categoria:"Periféricos",
        precio:3299,
        descuento:12,
        imagen:"razer-huntsman-mini.jpg",
        descripcion:"Teclado gaming compacto de formato 60% con switches ópticos y retroiluminación RGB personalizable."
    },

        {
        id:36,
        nombre:"Samsung Smart Monitor M5 27",
        categoria:"Monitores",
        precio:8999,
        descuento:10,
        imagen:"samsung-smart-monitor-m5.jpg",
        descripcion:"Monitor de 27 pulgadas con resolución Full HD, funciones inteligentes y conectividad versátil para trabajo y entretenimiento."
    },

    {
        id:37,
        nombre:"LG UltraGear 24GN600-B",
        categoria:"Monitores",
        precio:6999,
        descuento:8,
        imagen:"lg-ultragear-24gn600.avif",
        descripcion:"Monitor gaming Full HD de 24 pulgadas con frecuencia de 144 Hz y tecnología AMD FreeSync para una imagen fluida."
    },

    {
        id:38,
        nombre:"ASUS ProArt Display 27",
        categoria:"Monitores",
        precio:12999,
        descuento:5,
        imagen:"asus-proart-27.jpg",
        descripcion:"Monitor profesional de 27 pulgadas diseñado para edición de fotografía, video y trabajos creativos."
    },

    {
        id:39,
        nombre:"Acer Nitro KG241Y",
        categoria:"Monitores",
        precio:5999,
        descuento:10,
        imagen:"acer-nitro-kg241y.webp",
        descripcion:"Monitor gaming de 24 pulgadas con resolución Full HD, alta frecuencia de actualización y diseño pensado para videojuegos."
    },

    {
        id:40,
        nombre:"BenQ MOBIUZ EX2710S",
        categoria:"Monitores",
        precio:9499,
        descuento:7,
        imagen:"benq-mobiuz-ex2710s.jpg",
        descripcion:"Monitor gaming Full HD de 27 pulgadas con alta frecuencia de actualización, altavoces integrados y excelente respuesta."
    },

    {
        id:41,
        nombre:"JBL Flip 6",
        categoria:"Audio",
        precio:2499,
        descuento:8,
        imagen:"jbl-flip-6.jpg",
        descripcion:"Altavoz portátil Bluetooth resistente al agua con sonido potente y batería de larga duración."
    },

    {
        id:42,
        nombre:"Sony SRS-XB23",
        categoria:"Audio",
        precio:2299,
        descuento:10,
        imagen:"sony-srs-xb23.jpg",
        descripcion:"Altavoz inalámbrico portátil con sonido potente, diseño resistente al agua y batería para varias horas de reproducción."
    },

    {
        id:43,
        nombre:"JBL Quantum 400",
        categoria:"Audio",
        precio:2799,
        descuento:5,
        imagen:"jbl-quantum-400.jpg",
        descripcion:"Audífonos gaming con sonido envolvente, iluminación RGB y micrófono desmontable para comunicación durante partidas."
    },

    {
        id:44,
        nombre:"Logitech Z407",
        categoria:"Audio",
        precio:3299,
        descuento:10,
        imagen:"logitech-z407.jpg",
        descripcion:"Sistema de altavoces 2.1 con subwoofer, conexión Bluetooth y control inalámbrico para escritorio."
    },

    {
        id:45,
        nombre:"Xiaomi Redmi Note 13 Pro",
        categoria:"Móviles",
        precio:8499,
        descuento:10,
        imagen:"redmi-note-13-pro.jpg",
        descripcion:"Smartphone con pantalla AMOLED de alta resolución, cámara de 200 MP y batería de gran capacidad."
    },

        {
        id:46,
        nombre:"Logitech MX Master 3S",
        categoria:"Periféricos",
        precio:3299,
        descuento:8,
        imagen:"logitech-mx-master-3s.jpg",
        descripcion:"Mouse inalámbrico avanzado con sensor de alta precisión, botones programables y diseño ergonómico para productividad."
    },

    {
        id:47,
        nombre:"Logitech K380",
        categoria:"Periféricos",
        precio:1299,
        descuento:5,
        imagen:"logitech-k380.jpg",
        descripcion:"Teclado inalámbrico compacto con conexión Bluetooth y diseño cómodo para trabajar con varios dispositivos."
    },

    {
        id:48,
        nombre:"Elgato Stream Deck MK.2",
        categoria:"Periféricos",
        precio:4499,
        descuento:10,
        imagen:"elgato-stream-deck-mk2.jpg",
        descripcion:"Controlador con teclas programables para administrar transmisiones, aplicaciones, accesos directos y tareas."
    },

    {
        id:49,
        nombre:"Razer BlackShark V2 Pro",
        categoria:"Audio",
        precio:4999,
        descuento:12,
        imagen:"razer-blackshark-v2-pro.jpg",
        descripcion:"Audífonos gaming inalámbricos con sonido envolvente, micrófono de alta calidad y batería de larga duración."
    },

    {
        id:50,
        nombre:"HyperX QuadCast S",
        categoria:"Audio",
        precio:3999,
        descuento:8,
        imagen:"hyperx-quadcast-s.jpg",
        descripcion:"Micrófono USB para gaming y streaming con iluminación RGB, controles táctiles y excelente calidad de captura."
    },

    {
        id:51,
        nombre:"TP-Link Archer AX55",
        categoria:"Accesorios",
        precio:2499,
        descuento:10,
        imagen:"tp-link-archer-ax55.jpg",
        descripcion:"Router Wi-Fi 6 de alto rendimiento con gran cobertura, velocidades rápidas y funciones avanzadas de seguridad."
    },

    {
        id:52,
        nombre:"Kingston DataTraveler 128GB",
        categoria:"Accesorios",
        precio:599,
        descuento:5,
        imagen:"kingston-datatraveler-128gb.jpg",
        descripcion:"Memoria USB de 128 GB para almacenar y transportar documentos, fotografías, videos y otros archivos."
    },

    {
        id:53,
        nombre:"Samsung T7 Portable SSD 1TB",
        categoria:"Accesorios",
        precio:3499,
        descuento:10,
        imagen:"samsung-t7-1tb.jpg",
        descripcion:"Unidad SSD externa de 1 TB con alta velocidad de transferencia y diseño compacto para transportar fácilmente."
    },

    {
        id:54,
        nombre:"Logitech C920 HD Pro",
        categoria:"Accesorios",
        precio:2199,
        descuento:7,
        imagen:"logitech-c920.jpg",
        descripcion:"Webcam Full HD para videollamadas y streaming con micrófonos estéreo y corrección automática de iluminación."
    },

    {
        id:55,
        nombre:"Anker PowerConf C200",
        categoria:"Accesorios",
        precio:1999,
        descuento:5,
        imagen:"anker-powerconf-c200.jpg",
        descripcion:"Webcam de alta resolución con micrófonos integrados y funciones de enfoque para videollamadas y reuniones."
    },

    {
        id:56,
        nombre:"Razer Gigantus V2 XXL",
        categoria:"Accesorios",
        precio:999,
        descuento:8,
        imagen:"razer-gigantus-v2-xxl.jpg",
        descripcion:"Alfombrilla gaming de gran tamaño con superficie optimizada para movimientos precisos del mouse y teclado."
    },

    {
        id:57,
        nombre:"Google Pixel 8",
        categoria:"Móviles",
        precio:16999,
        descuento:7,
        imagen:"google-pixel-8.jpg",
        descripcion:"Smartphone con cámara avanzada, pantalla OLED, procesador Google Tensor y funciones inteligentes de fotografía."
    },

    {
        id:58,
        nombre:"UGREEN Hub USB-C 6 en 1",
        categoria:"Accesorios",
        precio:1499,
        descuento:5,
        imagen:"ugreen-hub-usb-c.jpg",
        descripcion:"Hub USB-C multifunción con puertos adicionales para conectar dispositivos, almacenamiento externo y accesorios."
    },

    {
        id:59,
        nombre:"Belkin BoostCharge 65W",
        categoria:"Accesorios",
        precio:1799,
        descuento:8,
        imagen:"belkin-boostcharge-65w.jpg",
        descripcion:"Cargador compacto de 65 W con tecnología de carga rápida para laptops, teléfonos y otros dispositivos compatibles."
    },

    {
        id:60,
        nombre:"Samsung Galaxy S24",
        categoria:"Móviles",
        precio:21999,
        descuento:10,
        imagen:"samsung-galaxy-s24.jpg",
        descripcion:"Smartphone premium con pantalla Dynamic AMOLED 2X, cámaras avanzadas, alto rendimiento y conectividad 5G."
    }

];