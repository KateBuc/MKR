var simplemaps_countrymap_mapdata={
  main_settings: {
   //General settings
    width: "responsive", //'700' or 'responsive'
    background_color: "#FFFFFF",
    background_transparent: "yes",
    border_color: "#ffffff",
    
    //State defaults
    state_description: "State description",
    state_color: "#88A4BC",
    state_hover_color: "#3B729F",
    state_url: "",
    border_size: 1.5,
    all_states_inactive: "no",
    all_states_zoomable: "yes",
    
    //Location defaults
    location_description: "Location description",
    location_url: "",
    location_color: "#FF0067",
    location_opacity: 0.8,
    location_hover_opacity: 1,
    location_size: 25,
    location_type: "square",
    location_image_source: "frog.png",
    location_border_color: "#FFFFFF",
    location_border: 2,
    location_hover_border: 2.5,
    all_locations_inactive: "no",
    all_locations_hidden: "no",
    
    //Label defaults
    label_color: "#ffffff",
    label_hover_color: "#ffffff",
    label_size: 16,
    label_font: "Arial",
    label_display: "auto",
    label_scale: "yes",
    hide_labels: "no",
    hide_eastern_labels: "no",
   
    //Zoom settings
    zoom: "yes",
    manual_zoom: "yes",
    back_image: "no",
    initial_back: "no",
    initial_zoom: "-1",
    initial_zoom_solo: "no",
    region_opacity: 1,
    region_hover_opacity: 0.6,
    zoom_out_incrementally: "yes",
    zoom_percentage: 0.99,
    zoom_time: 0.5,
    
    //Popup settings
    popup_color: "white",
    popup_opacity: 0.9,
    popup_shadow: 1,
    popup_corners: 5,
    popup_font: "12px/1.5 Verdana, Arial, Helvetica, sans-serif",
    popup_nocss: "no",
    
    //Advanced settings
    div: "map",
    auto_load: "yes",
    url_new_tab: "no",
    images_directory: "default",
    fade_time: 0.1,
    link_text: "View Website",
    popups: "detect",
    state_image_url: "",
    state_image_position: "",
    location_image_url: ""
  },
  state_specific: {
    UA05: {
      name: "Vinnytska",
      image_url: "https://i.pinimg.com/170x/d9/a8/a5/d9a8a5f14ef1cae4578f197e1c5bb8f9.jpg",
      description: "Переважають геометричні мотиви — трикутники, ромби, «сосонки»; кольори — червоний, чорний, жовтий. Символізують родючість і сонце."
    },
    UA07: {
      name: "Volynska",
      description: "Простий, але чіткий орнамент: хрестики, сонця, «баранячі ріжки». Основні кольори — червоний, чорний, білий. Часто використовують техніку «дряпанки».",
      image_url: "data:image/jpeg;base64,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"
    },
    UA09: {
      name: "Luhanska",
      description: "Писанки яскраві, з елементами зірок, кіл, квітів. Основні кольори — червоний, жовтий, зелений. Візерунки відображають сонячну енергію та відкритість степу.",
      image_url: "data:image/jpeg;base64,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"
    },
    UA12: {
      name: "Dnipropetrovska",
      description: "Орнаменти часто містять хвилі, лінії, символи води. Кольори насичені — червоний і чорний, іноді з жовтими акцентами. Писанки передають динаміку і силу Придніпров’я.",
      image_url: "https://nd-ukraine.com/storage/10581/68e91e3b47778-sax-kp0012-1_419_531.jpg"
    },
    UA14: {
      name: "Donetska",
      description: "У візерунках переважають рослинні та природні мотиви — квіти, колоски, птахи. Кольори яскраві, з перевагою червоного, зеленого й жовтого. Символізують добробут і життя.",
      image_url: "https://www.depo.ua/static/files/gallery_uploads/images/7777%20%207%207%207.jpg"
    },
    UA18: {
      name: "Zhytomyrska",
      description: "Характерні геометричні фігури — хрестики, «ріжки», «грабельки». Основні кольори — червоний і чорний.",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkPN_m8eZc9NtSV5rKtky36PaNzbqKqUiX_w&s"
    },
    UA21: {
      name: "Zakarpatska",
      description: "Дуже кольорові писанки, часто багатобарвні (до 7 кольорів). Орнаменти — квіти, зірки, хвилясті лінії, сонце. Композиції складні, з декоративними деталями.",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPctCVBMGWe-OOrxE7v-mygNSutbDJWXXDUw&s"
    },
    UA23: {
      name: "Zaporizka",
      description: "Символіка пов’язана з козацькою культурою: хрести, сонце, хвилі, птахи. Кольори — червоний, чорний, білий. Візерунки прості, але змістовні, передають енергію степу.",
      image_url: "https://zp.depo.ua/uploads/posts/20190423/754x/5khfzcfpTtboUvfu5SCejsG35nXRpebzyshT71AF.jpeg"
    },
    UA26: {
      name: "Ivano-Frankivska",
      description: "Гуцульські писанки відомі складним дрібним орнаментом: «грабельки», «вічка», «сосонки». Барви контрастні — червоний, жовтий, чорний, зелений. Орнаменти симетричні, насичені.",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA7QQiJmDqft_1-8jnZqqvIj7EyF_FxG_dyQ&s"
    },
    UA30: {
      name: "Kyivska",
      description: "Переважають геометричні мотиви — хрести, «сорок клинців», сонячні знаки. Кольори традиційні: червоний, чорний, жовтий. Писанки гармонійні, зі збалансованими формами.",
      image_url: "https://dovkola.media/wp-content/uploads/2023/04/8dac383b53e15dfc5ecfd21b00485684.jpeg"
    },
    UA32: {
      name: "Kyiv"
    },
    UA35: {
      name: "Kirovohradska",
      description: "Орнаменти поєднують геометричні та рослинні елементи. Квіти, колоски, лінії. Палітра тепла — червоний, жовтий, чорний. Відчутний вплив подільських традицій.",
      image_url: "https://gre4ka.info/wp-content/uploads/2022/04/160484121_3761654883950454_5587581677235763396_n-469-1024x768.jpg?v=1699268614"
    },
    UA40: {
      name: "Sevastopilska",
      description: "Мотиви з морською символікою — хвилі, сонце, виноград, геометричні лінії. Кольори — синій, жовтий, білий. Відчутний вплив грецьких та кримських традицій."
    },
    UA43: {
      name: "Avtonomna Respublika Krym",
      description: "Орнаменти поєднують геометрію та рослинні елементи. Часто зображують сонце, місяць, листя. Переважають синій, червоний і зелений кольори.",
      image_url: "https://rukotvory.com.ua/wp-content/uploads/2012/07/DSCN0517.jpg?x71483"
    },
    UA46: {
      name: "Lvivska",
      description: "Галицькі писанки мають чітку симетрію. Мотиви — «ружі», хрести, трикутники. Кольори насичені — червоний, чорний, білий. Стиль вишуканий і строгий.",
      image_url: "https://kp.ua/img/forall/u/186/8/photo_2024-04-17_13-12-061.jpg"
    },
    UA48: {
      name: "Mykolaivska",
      description: "Орнаменти з хвилями, квітами, колосками. Кольори світлі — блакитний, зелений, жовтий. Писанки мають спокійний, морський настрій.",
      image_url: "https://dovkola.media/wp-content/uploads/2023/04/pusanka_slobozhanzyna.jpg"
    },
    UA51: {
      name: "Odeska",
      description: "Традиції поєднують південну барвистість і морські мотиви — риби, сонце, хвилі. Кольори теплі, яскраві: червоний, оранжевий, синій.",
      image_url: "https://dovkola.media/wp-content/uploads/2023/04/fc9113da7fbe06b9569415a58d5b1f0d.jpeg"
    },
    UA53: {
      name: "Poltavska",
      description: "Орнаменти чіткі й стримані: хрести, «берегиня», «сорок клинців». Кольори — червоний, жовтий, чорний. Візерунки гармонійні, з м’якими лініями.",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRePDyrqVQJ5woQ6b7Q44Yb8tQmr58-ET3EMA&s"
    },
    UA56: {
      name: "Rivnenska",
      description: "Поліські мотиви: хрестики, кола, «сосонки». Палітра традиційна — червоний і чорний на білому тлі. Орнаменти прості, але символічні.",
      image_url: "https://ror.gov.ua/upload/content/2023/May/4YAiya5G.jpeg"
    },
    UA59: {
      name: "Sumska",
      description: "Геометричні орнаменти — зірки, лінії, «грабельки». Кольори насичені, але врівноважені: червоний, жовтий, чорний. Символізують стабільність і гармонію.",
      image_url: "https://cukr-city.b-cdn.net/wp-content/uploads/2025/04/fb-Iryny-Mykhalevych-2-1.jpg.webp"
    },
    UA61: {
      name: "Ternopilska",
      description: "Орнаменти складні й симетричні — «вічка», «грабельки», «сосонки». Кольори — червоний, жовтий, чорний. Писанки детальні, з ретельною проробкою форм.",
      image_url: "https://www.oksana-bilous.com/wp-content/uploads/2018/10/167513_186516538048655_1967552_n.jpg"
    },
    UA63: {
      name: "Kharkivska",
      description: "Орнаменти різноманітні — зірки, хрести, хвилі, квіти. Писанки яскраві, життєрадісні. Основні кольори — жовтий і червоний.",
      image_url: "https://www.cultura.kh.ua/images/stories/1_copy_copy_copy.png"
    },
    UA65: {
      name: "Khersonska",
      description: "Простий, лаконічний орнамент: сонце, зерно, вода. Кольори — світлі: жовтий, синій, білий. Відображають м’якість і відкритість південного краю.",
      image_url: "https://lib.kherson.ua/files/lib/Image/reeding_room/ukrainskakultura/images_2.jpg"
    },
    UA68: {
      name: "Khmelnytska",
      description: "Подільські орнаменти — «сосонки», «ружі», «грабельки». Поєднання червоного, чорного й жовтого кольорів. Гармонійний і теплий стиль.",
      image_url: "https://dovkola.media/wp-content/uploads/2023/04/de07478ea1c43a15bf48fbab2ce0f5b6.jpeg"
    },
    UA71: {
      name: "Cherkaska",
      description: "Центральноукраїнські мотиви — сонце, хрест, «сорок клинців». Кольори традиційні: червоний, чорний, жовтий. Писанки врівноважені, символічні.",
      image_url: "https://provce.ck.ua/wp-content/uploads/2021/05/ArticleImages_70654_Pysanka.jpg"
    },
    UA74: {
      name: "Chernihivska",
      image_url: "https://lh3.googleusercontent.com/proxy/LHVZKLND-SrIc_UyPK62MBns4_dGyUuf-5lOmRyQL8C9gc3aEq4Ljk3tvMj5oWUh24fP2OBjqhi4MTzmWiSJs1TnY-YVa7DnnnGM2jPr2npr",
      description: "Простий поліський орнамент — хрести, лінії, «ріжки». Кольори стримані — червоний і чорний. Давній, автентичний характер."
    },
    UA77: {
      name: "Chernivetska",
      description: "Буковинські писанки барвисті, багатошарові. Орнаменти — «ружі», «сонечка», геометричні візерунки. Кольори різноманітні — зелений, синій, червоний.",
      image_url: "https://www.uamodna.com/assets/articles/image/ctwucarq/fullsize.jpg"
    }
  },
  
  labels: {
    UA05: {
      name: "Vinnytska",
      parent_id: "UA05"
    },
    UA07: {
      name: "Volynska",
      parent_id: "UA07"
    },
    UA09: {
      name: "Luhanska",
      parent_id: "UA09"
    },
    UA12: {
      name: "Dnipropetrovska",
      parent_id: "UA12"
    },
    UA14: {
      name: "Donetska",
      parent_id: "UA14"
    },
    UA18: {
      name: "Zhytomyrska",
      parent_id: "UA18"
    },
    UA21: {
      name: "Zakarpatska",
      parent_id: "UA21"
    },
    UA23: {
      name: "Zaporizka",
      parent_id: "UA23"
    },
    UA26: {
      name: "Ivano-Frankivska",
      parent_id: "UA26"
    },
    UA30: {
      name: "Kyivska",
      parent_id: "UA30"
    },
    UA32: {
      name: "Kyivska",
      parent_id: "UA32"
    },
    UA35: {
      name: "Kirovohradska",
      parent_id: "UA35"
    },
    UA40: {
      name: "Sevastopilska",
      parent_id: "UA40"
    },
    UA43: {
      name: "Avtonomna Respublika Krym",
      parent_id: "UA43"
    },
    UA46: {
      name: "Lvivska",
      parent_id: "UA46"
    },
    UA48: {
      name: "Mykolaivska",
      parent_id: "UA48"
    },
    UA51: {
      name: "Odeska",
      parent_id: "UA51"
    },
    UA53: {
      name: "Poltavska",
      parent_id: "UA53"
    },
    UA56: {
      name: "Rivnenska",
      parent_id: "UA56"
    },
    UA59: {
      name: "Sumska",
      parent_id: "UA59"
    },
    UA61: {
      name: "Ternopilska",
      parent_id: "UA61"
    },
    UA63: {
      name: "Kharkivska",
      parent_id: "UA63"
    },
    UA65: {
      name: "Khersonska",
      parent_id: "UA65"
    },
    UA68: {
      name: "Khmelnytska",
      parent_id: "UA68"
    },
    UA71: {
      name: "Cherkaska",
      parent_id: "UA71"
    },
    UA74: {
      name: "Chernihivska",
      parent_id: "UA74"
    },
    UA77: {
      name: "Chernivetska",
      parent_id: "UA77"
    }
  },
  legend: {
    entries: []
  },
  regions: {}
};