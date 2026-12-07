const guide = (id,caption) => ({ id:`device-${id}`, kind:'deviceGuide', caption });
const annotated = (id,source,caption) => ({ id:`device-official-${id}`, kind:'deviceGuide', source, caption });
const manualArt = (id,source,caption) => ({ id:`device-manual-${id}`, kind:'deviceManualExcerpt', source, caption });
const productArt = (id,source,caption) => ({ id:`device-reference-${id}`, kind:'deviceProductReference', source, caption });

const power = '전원 · POWER';
const laundryHours = [
  '이용 시간은 오전 9시부터 오후 9시 전까지입니다.',
  'Use the laundry between 9 AM and 9 PM.',
  'ご利用時間は9:00〜21:00です。',
  '洗衣设施开放时间为 09:00 至 21:00。',
  '洗衣設施開放時間為 09:00 至 21:00。',
];
const hotWater = ['온수 / HOT WATER', [
  '조절기에서 온수 표시를 확인한 뒤 수도를 온수 쪽으로 틀고 잠시 기다리세요. 사용 전에 물 온도를 확인하세요.',
  'Check that hot water is enabled on the controller, then turn the tap to hot and wait briefly. Check the water temperature before use.',
  '操作部の「온수」表示を確認し、蛇口をお湯側に開いて少し待ちます。使う前に湯温を確認してください。',
  '确认控制器显示「온수」，将水龙头转至热水侧并稍等。使用前请先确认水温。',
  '確認控制器顯示「온수」，將水龍頭轉至熱水側並稍等。使用前請先確認水溫。',
]];

export const applianceItems = [
  {
    id:'cooling', area:'room', symbol:'airConditioner',
    tileTitle:['에어컨','Air conditioning','エアコン','空调','冷氣'],
    visuals:[
      guide('ac-wall',['301호 벽면 조작부 · 전원과 온도','Room 301 wall control · Power and temperature','301号室の壁面操作部・電源と温度','301 号房墙面控制器 · 电源与温度','301 號房壁面控制器 · 電源與溫度']),
      guide('ac',['삼성 리모컨 DB98-32905B-00 · 전원, 모드, 온도','Samsung remote DB98-32905B-00 · Power, mode and temperature','Samsungリモコン DB98-32905B-00・電源、モード、温度','三星遥控器 DB98-32905B-00 · 电源、模式与温度','三星遙控器 DB98-32905B-00 · 電源、模式與溫度']),
      productArt('ac','Samsung DB98-32905B-00',['무선 리모컨 전체 버튼','Wireless remote layout','ワイヤレスリモコンの全体','无线遥控器按键布局','無線遙控器按鍵配置']),
    ],
    title:['객실 에어컨','Room air conditioning','客室のエアコン','客房空调','客房冷氣'],
    photo:{ id:'guide-abode-room-controls', marks:[[6,44]], caption:['301호 실제 사진 · 거울 왼쪽 벽의 삼성 조작부','Room 301 · Samsung wall control to the left of the mirror','301号室の実物写真・鏡の左側のSamsung操作部','301 号房实拍 · 镜子左侧的三星墙面控制器','301 號房實拍 · 鏡子左側的三星壁面控制器'] },
    controls:[
      [power, ['벽면 조작부나 객실 리모컨에서 전원을 켜세요.', 'Turn on the air conditioner at the wall control or with the room remote.', '壁の操作部または客室のリモコンで電源を入れます。', '使用墙面控制器或客房遥控器开机。', '使用壁面控制器或客房遙控器開機。']],
      ['냉방 / COOL', ['운전 모드를 냉방으로 선택한 뒤 온도를 조절하세요.', 'Select Cool mode and adjust the set temperature.', '冷房モードを選び、設定温度を調節してください。', '选择制冷模式，再调节设定温度。', '選擇冷房模式，再調整設定溫度。']],
      [power, ['외출하거나 퇴실할 때 에어컨을 꺼 주세요. 사진과 조작부가 다르면 호스트에게 문의하세요.', 'Turn off the air conditioner before leaving. If your controls look different, message your host.', '外出・退室時は電源を切ってください。写真と操作部が異なる場合はホストへお尋ねください。', '外出或退房时请关闭空调。若控制器与照片不同，请联系房东。', '外出或退房時請關閉冷氣。若控制器與照片不同，請聯絡房東。']],
    ],
  },
  {
    id:'heating', area:'room', symbol:'floorHeat',
    title:['난방·온수','Heating & hot water','暖房・給湯','地暖与热水','地暖與熱水'],
    tileHint:['전기장판 사용법 포함','Includes heated mat guide','電気マットの使い方も掲載','含电热垫使用指南','含電熱墊使用指南'],
    heatingSections:[
      {
        id:'3f', title:['3층','3F','3階','3 楼','3 樓'],
        model:'Rinnai RC610-27KF',
        manual:'https://ebook.rinnai.co.kr/ecatalogm.asp?Dir=386&eclang=ko',
        visuals:[
          annotated('rinnai-rc610','Rinnai RC610',['3층 · 난방과 온수 버튼','3F · Heating and hot-water buttons','3階・暖房と給湯ボタン','3 楼 · 暖气与热水按钮','3 樓 · 暖氣與熱水按鈕']),
          manualArt('rinnai-rc610','Rinnai RC610',['조절기의 버튼 이름과 위치','Controller buttons and labels','操作部のボタン名称と位置','控制器按钮名称和位置','控制器按鈕名稱與位置']),
          manualArt('rinnai-rc610-heat','Rinnai RC610',['난방을 켜고 온도 조절하기','Starting heating and adjusting the temperature','暖房の開始と温度調節','开启暖气并调节温度','開啟暖氣並調節溫度']),
        ],
        controls:[
          ['난방 / HEATING', ['전원을 켜고 난방 버튼을 누르세요. 난방 온도는 + / − 버튼으로 맞추세요.', 'Turn on the controller and press 난방 (Heating). Use + / − to set the heating temperature.', '電源を入れ、「난방」（暖房）を押し、＋／−ボタンで温度を調節してください。', '打开电源，按下「난방」（暖气），再用 + / − 按钮调节温度。', '開啟電源，按下「난방」（暖氣），再用 + / − 按鈕調節溫度。']],
          hotWater,
        ],
      },
      {
        id:'4f', title:['4층','4F','4階','4 楼','4 樓'],
        model:'Rinnai R324-25MF',
        manual:'https://old25.rinnai.co.kr/product/R324_eng.pdf',
        visuals:[
          annotated('rinnai-r324','Rinnai R324',['4층 · 난방 다이얼과 온수 버튼','4F · Heating dial and hot-water button','4階・暖房ダイヤルと給湯ボタン','4 楼 · 暖气旋钮与热水按钮','4 樓 · 暖氣旋鈕與熱水按鈕']),
          manualArt('rinnai-r324','Rinnai R324',['전원과 난방 조절부','Power and heating controls','電源と暖房操作部','电源和暖气控制区','電源與暖氣控制區']),
        ],
        controls:[
          ['난방 / HEATING', ['전원을 켜고 난방 다이얼을 돌려 온도를 맞추세요.', 'Turn on the controller and rotate the 난방 (Heating) dial to set the temperature.', '電源を入れ、「난방」（暖房）のダイヤルを回して温度を調節してください。', '打开电源，转动「난방」（暖气）旋钮调节温度。', '開啟電源，轉動「난방」（暖氣）旋鈕調節溫度。']],
          hotWater,
        ],
      },
      {
        id:'mat', symbol:'heatedMat', title:['전기장판','Heated mat','電気マット','电热垫','電熱墊'],
        controls:[
          ['타이머 / TIMER', ['전기장판을 사용할 때는 반드시 타이머를 설정하세요.', 'Always set a timer when using the heated mat.', '電気マットを使うときは必ずタイマーを設定してください。', '使用电热垫时请务必设置定时。', '使用電熱墊時請務必設定定時。']],
          ['전원 끄기 / POWER OFF', ['사용을 마치면 전기장판을 끄세요. 퇴실 전에는 객실 냉난방도 꺼 주세요.', 'Turn off the heated mat when finished. Turn off the room heating and air conditioning before checkout.', '使用後は電気マットの電源を切ってください。退室前に客室の冷暖房も切ってください。', '使用完毕后请关闭电热垫。退房前也请关闭客房的冷暖设备。', '使用完畢後請關閉電熱墊。退房前也請關閉客房的冷暖設備。']],
        ],
      },
    ],
  },
  {
    id:'projector', area:'room', symbol:'projector',
    visuals:[
      annotated('maxell','Maxell MP-JU4001',['전원 버튼과 본체 상태등','Remote power button and projector status light','電源ボタンと本体のランプ','遥控器电源键与机身状态灯','遙控器電源鍵與機身狀態燈']),
      manualArt('maxell','Maxell MP-JU4001J',['본체와 리모컨의 전원 위치','Power controls on the unit and remote','本体とリモコンの電源の位置','主机和遥控器电源的位置','主機與遙控器電源的位置']),
    ],
    title:['4층 빔프로젝터','4F projector','4階のプロジェクター','4 楼投影仪','4 樓投影機'],
    model:'Maxell MP-JU4001',
    manuals:[['MP-JU4001J (日本語)','https://proj.maxell.co.jp/service/pdf/MP-JU4001J_m_simple_00jpn1.pdf']],
    photo:{ id:'guide-abode-projector-room', marks:[[80,17]], caption:['4층 실제 사진 · 거실 천장에 설치된 프로젝터','Fourth floor · Projector mounted on the lounge ceiling','4階の実物写真・リビング天井のプロジェクター','4 楼实拍 · 客厅天花板上的投影仪','4 樓實拍 · 客廳天花板上的投影機'] },
    controls:[
      [`${power} · 3 SEC`, ['프로젝터 리모컨의 빨간 전원 버튼을 3초간 누르세요.', 'Hold the red power button on the projector remote for three seconds.', 'プロジェクターのリモコンの赤い電源ボタンを3秒間長押しします。', '长按投影仪遥控器的红色电源键 3 秒。', '長按投影機遙控器的紅色電源鍵 3 秒。']],
      ['STATUS · GREEN', ['천장 본체의 상태등이 초록색으로 켜질 때까지 기다리세요.', 'Wait for the status light on the ceiling unit to turn solid green.', '天井の本体のランプが緑色に点灯するまで待ちます。', '等待天花板上主机的状态灯变为常亮绿色。', '等待天花板上主機的狀態燈變為恆亮綠色。']],
      ['TV 전원 · TV POWER', ['초록색 표시등이 켜지면 별도의 TV 리모컨에서 전원을 누르세요. 화면이 나오지 않으면 호스트에게 문의하세요.', 'Once the light is green, press power on the separate TV remote. Message your host if no picture appears.', '緑色に点灯したら、別のテレビ用リモコンの電源を押します。映らない場合はホストへご連絡ください。', '绿灯亮起后，按另一支电视遥控器的电源键。没有画面时请联系房东。', '綠燈亮起後，按另一支電視遙控器的電源鍵。沒有畫面時請聯絡房東。']],
    ],
  },
  {
    id:'speaker', area:'room', symbol:'speaker',
    visuals:[
      guide('speaker',['스피커 상단 버튼 · 전원, 재생, 모드','Top of the speaker · Power, playback and mode','スピーカー上面・電源、再生、モード','音箱顶部按钮 · 电源、播放与模式','喇叭頂部按鈕 · 電源、播放與模式']),
      productArt('britz','Britz BZ-HMR',['상단 버튼 확대','Close-up of the top buttons','上面ボタンの拡大','顶部按键特写','頂部按鍵特寫']),
    ],
    title:['블루투스 스피커','Bluetooth speaker','Bluetoothスピーカー','蓝牙音箱','藍牙喇叭'],
    model:'Britz BZ-HMR',
    controls:[
      [power, ['객실 스피커의 전원을 켜고 휴대전화의 블루투스 설정을 여세요.', 'Turn on the room speaker and open Bluetooth settings on your phone.', '客室のスピーカーの電源を入れ、携帯電話のBluetooth設定を開きます。', '打开客房音箱，再打开手机的蓝牙设置。', '開啟客房喇叭，再開啟手機的藍牙設定。']],
      ['BLUETOOTH', ['기기 목록에서 스피커를 선택하고 연결되면 음악을 재생하세요. 밤 9시 이후에는 음량을 낮춰 주세요.', 'Select the speaker in the device list, then play audio after it connects. Keep the volume low after 9 PM.', '機器一覧でスピーカーを選び、接続後に再生します。21時以降は音量を控えめにしてください。', '从设备列表选择音箱，连接后再播放。21:00 以后请调低音量。', '從裝置列表選擇喇叭，連線後再播放。21:00 以後請調低音量。']],
    ],
  },
  {
    id:'hood', area:'kitchen', symbol:'rangeHood',
    visuals:[
      guide('hood',['301호 주방 후드 · 조명, 풍량, 정지 버튼','Room 301 range hood · Light, fan speed and stop','301号室のレンジフード・照明、風量、停止ボタン','301 号房抽油烟机 · 照明、风速、停止按钮','301 號房抽油煙機 · 照明、風速、停止按鈕']),
      manualArt('hood','Haatz SIH-30S / IDS-30S',['터치 패널과 조명·풍량·정지 기호','Touch panel and light, speed and stop symbols','タッチパネルと照明・風量・停止の記号','触控面板和照明、风速、停止图标','觸控面板和照明、風速、停止圖示']),
    ],
    title:['주방 후드','Range hood','レンジフード','抽油烟机','抽油煙機'],
    model:'Haatz SIH-30S',
    manuals:[['SIH-30S / IDS-30S','https://haatzmall.com/board/view.php?bdId=guide&sno=47']],
    photo:{ id:'guide-laundry', marks:[[29,27]], caption:['301호 실제 사진 · 인덕션 위 스테인리스 후드','Room 301 · Stainless-steel hood above the cooktop','301号室の実物写真・IHの上にあるステンレス製フード','301 号房实拍 · 电磁炉上方的不锈钢油烟机','301 號房實拍 · 電磁爐上方的不鏽鋼抽油煙機'] },
    controls:[
      ['풍량 / FAN SPEED', ['조리 전에 팬 모양을 눌러 풍량을 1~3단으로 조절하세요.', 'Tap the fan symbol to choose speed 1–3 before cooking.', '調理前にファンマークを押し、風量を1〜3から選びます。', '烹饪前，按风扇图标选择 1 至 3 档。', '烹調前，按風扇圖示選擇 1 至 3 檔。']],
      ['조명 / LIGHT', ['해 모양을 눌러 조명을 켜거나 끄세요.', 'Tap the sun symbol to turn the light on or off.', '太陽マークで照明のオン・オフを切り替えます。', '按太阳图标开关照明。', '按太陽圖示開關照明。']],
      ['정지 / STOP', ['조리를 마치면 네모 버튼을 눌러 팬을 멈추세요.', 'Tap the square button to stop the fan after cooking.', '調理後は四角いボタンでファンを停止します。', '烹饪结束后，按方形按钮停止风扇。', '烹調結束後，按方形按鈕停止風扇。']],
    ],
  },
  {
    id:'cooktop', area:'kitchen', symbol:'cooktop',
    visuals:[
      annotated('induction','Haatz IH-232S',['전원과 오른쪽 인덕션 화력 + / −','Power and the induction heat controls (+ / −) on the right','電源と右側のIH火力調節（+ / −）','电源与右侧火力调节（+ / −）','電源與右側火力調節（+ / −）']),
      manualArt('induction','Haatz IH-232S',['조작 패널 전체 배치','Full touch-panel layout','操作パネル全体','完整触控面板布局','完整觸控面板配置']),
    ],
    title:['인덕션','Induction cooktop','IH調理器','电磁炉','電磁爐'],
    model:'Haatz IH-232S',
    manuals:[['IH-232S','https://www.haatz.com/upload/manual/202601/1767614269_m0152470_20260105205749.pdf']],
    photo:{ id:'guide-laundry', marks:[[32,56]], caption:['301호 실제 사진 · 싱크대 오른쪽 검은 인덕션 상판','Room 301 · Black cooktop to the right of the sink','301号室の実物写真・流しの右にある黒いIH調理器','301 号房实拍 · 水槽右侧的黑色电磁炉','301 號房實拍 · 水槽右側的黑色電磁爐'] },
    controls:[
      [`${power} → INDUCTION + / −`, ['인덕션용 냄비나 팬을 화구 가운데에 놓으세요. 전원을 약 1초간 누른 뒤 오른쪽 Induction + / −로 화력을 조절하세요. 왼쪽 Timer는 작동 시간을 설정합니다.', 'Centre an induction-compatible pan on the cooking zone. Hold Power for about one second, then adjust the heat with Induction + / − on the right. Timer on the left sets the cooking time.', 'IH対応の鍋を加熱部の中央に置きます。電源を約1秒押し、右側のInduction + / −で火力を調節します。左側のTimerで時間を設定できます。', '将电磁炉适用的锅放在炉区中央。按住电源键约 1 秒，再用右侧 Induction + / − 调节火力。左侧 Timer 用于设置时间。', '將電磁爐適用的鍋放在爐區中央。按住電源鍵約 1 秒，再用右側 Induction + / − 調整火力。左側 Timer 用於設定時間。']],
      ['H', ['조리를 마치면 전원을 끄세요. H가 표시되면 상판이 아직 뜨거우니 손대지 마세요.', 'Switch off after cooking. The H indicator means the glass is still hot. Keep your hands off it.', '調理後は電源を切ります。Hの表示中は天板が熱いため触れないでください。', '烹饪后请关闭电源。显示 H 表示台面仍热，请勿触摸。', '烹調後請關閉電源。顯示 H 代表檯面仍熱，請勿觸摸。']],
    ],
  },
  {
    id:'microwave', area:'kitchen', symbol:'microwave',
    visuals:[
      guide('microwave',['빠른 가열 · 10초 / 3분 / 정지·취소 / 시작·+30초','Quick heat · 10 sec / 3 min / Stop–Cancel / Start–+30 sec','すぐ温める · 10秒 / 3分 / 停止・取消 / スタート・+30秒','快速加热 · 10 秒 / 3 分钟 / 停止或取消 / 启动或加 30 秒','快速加熱 · 10 秒 / 3 分鐘 / 停止或取消 / 啟動或加 30 秒']),
      guide('microwave-modes',['추가 기능 · 출력조절 / 쾌속해동 / 즉석·냉동밥 / 자동요리 / 〈 〉','Cooking modes · Power level / Quick defrost / Ready or frozen rice / Auto cook / 〈 〉','追加機能 · 出力 / 急速解凍 / ご飯 / 自動調理 / 〈 〉','更多功能 · 功率 / 快速解冻 / 即食或冷冻米饭 / 自动烹调 / 〈 〉','更多功能 · 功率 / 快速解凍 / 即食或冷凍飯 / 自動烹調 / 〈 〉']),
      productArt('cuchen','Cuchen CMW-VN250W',['제품 안내의 즉석·냉동밥 버튼 순서','Product guide for ready or frozen rice','製品案内のご飯加熱手順','产品资料中的米饭加热步骤','產品資料中的米飯加熱步驟']),
    ],
    title:['전자레인지','Microwave','電子レンジ','微波炉','微波爐'],
    model:'Cuchen CMW-VN250W',
    photo:{ id:'guide-laundry', marks:[[77,55]], caption:['301호 실제 사진 · 조리대 오른쪽의 흰색 전자레인지','Room 301 · White microwave on the right side of the counter','301号室の実物写真・調理台右側の白い電子レンジ','301 号房实拍 · 台面右侧的白色微波炉','301 號房實拍 · 檯面右側的白色微波爐'] },
    controls:[
      ['MICROWAVE SAFE', ['전자레인지용 용기에 음식만 넣으세요. 금속, 포일, 밀폐 용기는 넣지 마세요.', 'Use a microwave-safe container. Remove metal and foil, and open any sealed lid before heating.', '電子レンジ対応容器を使用し、金属やアルミホイル、密閉容器は入れないでください。', '使用微波炉适用容器。勿放入金属、铝箔或密封容器。', '使用微波爐適用容器。請勿放入金屬、鋁箔或密封容器。']],
      ['시작/+30초 · START / +30 SEC', ['문을 닫고 조작부 오른쪽 아래의 시작/+30초를 눌러 짧게 데우세요.', 'Close the door and press 시작/+30초 (Start / +30 sec) at the bottom right for a short heat.', '扉を閉め、右下の「시작/+30초」（スタート・+30秒）を押して短時間加熱します。', '关门后按右下角的「시작/+30초」（启动 / 加 30 秒）短时加热。', '關門後按右下角的「시작/+30초」（啟動 / 加 30 秒）短時加熱。']],
      ['정지/취소 · STOP / CANCEL', ['멈추려면 왼쪽 아래의 정지/취소를 누르세요. 음식을 꺼낼 때는 뜨거운 용기와 증기에 주의하세요.', 'To stop, press 정지/취소 (Stop / Cancel) at the bottom left. Take care when handling hot containers and steam.', '止めるときは左下の「정지/취소」（停止・取消）を押します。取り出すときは容器の熱さや蒸気にご注意ください。', '按左下角的「정지/취소」（停止 / 取消）停止。取出食物时小心热容器和蒸气。', '按左下角的「정지/취소」（停止 / 取消）停止。取出食物時小心熱容器和蒸氣。']],
    ],
  },
  {
    id:'kettle', area:'kitchen', symbol:'kettle',
    visuals:[
      guide('kettle-switch',['손잡이 아래 전원 스위치를 아래로 누르세요.','Press down on the power switch below the handle.','持ち手の下にある電源スイッチを押し下げます。','向下按手柄下方的电源开关。','將手把下方的電源開關往下按。']),
      guide('kettle-fill',['물을 MAX 선 아래까지 채우세요.','Fill with water below the MAX line.','MAX線を超えないよう水を入れます。','加水至 MAX 线以下。','加水至 MAX 線以下。']),
      productArt('olly','OLLY OLK05',['제조사 제품 안내의 스위치 방향','Switch direction in the maker’s product guide','メーカー製品案内のスイッチ操作方向','厂商产品指南的开关方向','廠商產品指南的開關方向']),
    ],
    title:['전기포트','Electric kettle','電気ケトル','电热水壶','電熱水壺'],
    model:'OLLY OLK05B / OLK05W',
    controls:[
      ['WATER · MAX', ['포트를 받침에서 들어 물만 넣고 MAX 표시를 넘기지 마세요. 뚜껑을 닫은 뒤 받침에 올리세요.', 'Lift the kettle off the base and fill with water only, below MAX. Close the lid and set it back on the base.', 'ケトルを台から外し、MAXを超えないよう水だけを入れます。ふたを閉めて台に戻します。', '把水壶从底座取下，只加水且不得超过 MAX 线。合盖后放回底座。', '將水壺從底座取下，只加水且勿超過 MAX 線。蓋好後放回底座。']],
      [power, ['손잡이 아래의 스위치를 아래로 눌러 켜세요. 끓인 뒤에는 손잡이로 들고, 주둥이의 증기에 주의하세요.', 'Press the switch below the handle down to turn it on. When pouring, use the handle and keep clear of steam from the spout.', '持ち手の下のスイッチを押し下げて電源を入れます。注ぐ際は持ち手を使い、注ぎ口の蒸気に注意してください。', '向下按手柄下方的开关。倒水时握住把手，小心壶嘴蒸气。', '將手把下方的開關往下按。倒水時握住把手，小心壺嘴蒸氣。']],
    ],
  },
  {
    id:'purifier-3f', area:'kitchen', symbol:'waterDispenser',
    tileTitle:['3층 냉온정수기','3F water dispenser','3階 温冷浄水器','3 楼冷热饮水机','3 樓冷熱飲水機'],
    visuals:[
      annotated('chungho','Chungho WP-30C9460BN',['앞면의 온도 선택과 취수 버튼','Front temperature and dispense buttons','前面の温度選択と注水ボタン','正面的温度选择与出水按钮','正面的溫度選擇與出水按鈕']),
      manualArt('chungho','Chungho WP-30C9460BN',['앞면과 상단의 조작부','Front and top controls','前面と上面の操作部','前面和顶部控制区','前面與頂部控制區']),
    ],
    title:['3층 냉온정수기','3F hot and cold water dispenser','3階の温冷浄水器','3 楼冷热饮水机','3 樓冷熱飲水機'],
    model:'Chungho WP-30C9460BN',
    manuals:[['WP-30C9460BN','https://www.chungho.co.kr/newch/admin/manual/202405290953002979.pdf']],
    controls:[
      ['냉수 / 정수 / 온수', ['컵을 출수구 아래에 놓고 냉수, 정수 또는 온수를 선택하세요. 정수는 실온 물입니다.', 'Place a cup below the spout. Choose 냉수 (cold), 정수 (room temperature) or 온수 (hot).', '注ぎ口の下にコップを置き、「냉수」冷水、「정수」常温水、「온수」温水を選びます。', '将杯子放在出水口下方，选择「냉수」冷水、「정수」常温水或「온수」热水。', '將杯子放在出水口下方，選擇「냉수」冷水、「정수」常溫水或「온수」熱水。']],
      ['취수 / DISPENSE', ['앞면의 취수 버튼을 눌러 물을 받으세요. 온수 선택 시 버튼이 빨간색으로 표시되니 화상에 주의하세요.', 'Touch 취수 on the front to dispense. The button turns red when hot water is selected. Take care to avoid burns.', '前面の「취수」を押して注ぎます。温水を選ぶとボタンが赤く光ります。やけどにご注意ください。', '按正面的「취수」出水。选择热水时按钮会变红，请小心烫伤。', '按正面的「취수」出水。選擇熱水時按鈕會變紅，請小心燙傷。']],
    ],
  },
  {
    id:'purifier-4f', area:'kitchen', symbol:'waterTap',
    tileTitle:['4층 직수 정수기','4F filtered-water tap','4階 浄水専用蛇口','4 楼净水龙头','4 樓淨水龍頭'],
    visuals:[
      annotated('cuckoo','Cuckoo CP-AD011UGW',['수전 손잡이를 여는 방향','Which way to open the tap handle','蛇口のハンドルを開く方向','打开龙头手柄的方向','打開龍頭把手的方向']),
      manualArt('cuckoo','Cuckoo CP-AD011UGW',['수전 열림 방향','Direction to open the tap','蛇口を開く方向','打开龙头的方向','打開龍頭的方向']),
    ],
    title:['4층 직수 정수기','4F filtered-water tap','4階の浄水専用の蛇口','4 楼净水龙头','4 樓淨水龍頭'],
    model:'Cuckoo CP-AD011UGW',
    manuals:[['CP-AD011UGW','https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_a83bac30-b2ee-4e9b-a68f-fa11c20bd1aa.pdf']],
    controls:[
      ['TAP', ['싱크대의 정수 전용 수전에 컵을 대고 손잡이를 돌리세요. 이 제품은 가열 기능이 없는 직수형입니다.', 'Place a cup under the dedicated filtered-water tap and turn its handle. This unit does not heat the water.', '浄水専用の蛇口にコップを置き、ハンドルを回します。この機種に加熱機能はありません。', '将杯子放在净水专用龙头下并转动手柄。此机型不加热。', '將杯子放在淨水專用龍頭下並轉動把手。此機型無加熱功能。']],
      ['OFF', ['물을 받은 뒤 수전을 잠가 주세요. 출수할 때 잠깐 생기는 작은 기포는 정상입니다.', 'Close the tap when finished. Small bubbles that appear briefly while filling are normal here.', '注ぎ終わったら蛇口を閉めてください。注いだ直後の小さな気泡は正常です。', '取水后关闭龙头。出水时短暂出现小气泡属于正常现象。', '取水後關閉龍頭。出水時短暫出現小氣泡屬正常現象。']],
    ],
  },
  {
    id:'towels', area:'supplies', symbol:'towels',
    tileTitle:['수건·2층 게스트 박스','Towels & 2F guest box','タオル・2階ゲストボックス','毛巾·2 楼客用备品箱','毛巾·2 樓旅客備品箱'],
    visuals:[
      guide('guest-box',['엘리베이터로 2층에 올라가 복도의 게스트 박스를 이용하세요.','Take the elevator to floor 2 and find the guest box in the corridor.','エレベーターで2階へ。廊下にゲストボックスがあります。','坐电梯到二楼，在走廊找到客用备品箱。','搭電梯到二樓，在走廊找到旅客備品箱。'])
    ],
    title:['수건과 2층 게스트 박스','Towels and the floor 2 guest box','タオルと2階のゲストボックス','毛巾与 2 楼客用备品箱','毛巾與 2 樓旅客備品箱'],
    photo:{ id:'hall', portrait:true, marks:[[68,76]], caption:['건물 1층 엘리베이터 · 2층 복도로 올라가세요.','Ground-floor elevator · Go up to the second-floor corridor.','建物1階のエレベーター・2階の廊下へ。','一楼电梯 · 请上到二楼走廊。','一樓電梯 · 請上到二樓走廊。'] },
    text:['한국식 수건을 제공합니다. 더 필요하면 <strong>2층 게스트 박스</strong>를 이용해 주세요. 대형 바디타월은 제공하지 않습니다.','Korean-size towels are provided. Find extras in the <strong>floor 2 guest box</strong>. Large bath towels are not provided.','韓国サイズのタオルを備えています。追加は<strong>2階のゲストボックス</strong>をご利用ください。大判バスタオルはありません。','提供韩式尺寸毛巾，额外毛巾在<strong>2 楼宾客备品箱</strong>。不提供大浴巾。','提供韓式尺寸毛巾，額外毛巾在<strong>2 樓旅客備品箱</strong>。無提供大浴巾。'],
  },
];

export const laundryItems = [
  {
    id:'washer-2f', symbol:'laundry', title:['2층 복도 세탁기','2F corridor washer','2階廊下の洗濯機','2 楼走廊洗衣机','2 樓走廊洗衣機'],
    visuals:[
      annotated('samsung-washer','Samsung WF40F09M0Y',['전원 → 표준세탁 → 동작/일시정지','Power → Normal wash → Start / Pause','電源 → 標準洗濯 → スタート／一時停止','电源 → 标准洗涤 → 启动／暂停','電源 → 標準洗滌 → 啟動／暫停']),
      manualArt('samsung-washer','Samsung WF40F09M0Y',['세탁기 조작부 전체','Full washer control panel','洗濯機の操作部全体','洗衣机控制面板','洗衣機控制面板']),
      annotated('samsung-detergent','Samsung WF40F09M0Y',['세탁용 세제를 넣는 서랍','Where to add laundry detergent','洗剤を入れる引き出し','放洗涤剂的抽屉','放洗劑的抽屜']),
      manualArt('samsung-detergent','Samsung WF40F09M0Y',['세제함 열기와 세제 넣기','Opening the drawer and adding detergent','洗剤ケースの開け方と洗剤の入れ方','打开抽屉并加入洗涤剂','打開抽屜並加入洗劑']),
    ],
    model:'Samsung WF40F09M0Y · 9 kg',
    manuals:[['WF40F09M0Y','https://www.samsungsvc.co.kr/download/view?code=WF40F09M0Y&prd1DepNm=%EC%84%B8%ED%83%81%EA%B8%B0%2F%EA%B1%B4%EC%A1%B0%EA%B8%B0%2F%EC%97%90%EC%96%B4%EB%93%9C%EB%A0%88%EC%84%9C&prd2DepNm=%EB%93%9C%EB%9F%BC+%EC%84%B8%ED%83%81%EA%B8%B0']],
    controls:[
      [power, ['세탁물을 넣고 문을 닫으세요. 세제는 기기 옆에 있으며 세탁용 칸에 넣습니다. 전원을 켜세요.', 'Load the drum and close the door. Add detergent from beside the machines to the main wash compartment, then switch on.', '洗濯物を入れてドアを閉め、機器横の洗剤を洗濯用の投入口に入れ、電源を入れます。', '放入衣物并关门。将机器旁的洗涤剂加入主洗槽后开机。', '放入衣物並關門。將機器旁的洗衣劑加入主洗槽後開機。']],
      ['표준세탁 · NORMAL WASH', ['일상 세탁은 다이얼을 표준세탁에 맞추세요. 섬세한 옷은 라벨에 맞는 코스를 선택하세요.', 'Turn the dial to 표준세탁 (Normal Wash) for everyday loads. For delicate items, choose a cycle that matches the care label.', '普段の洗濯はダイヤルを「표준세탁」（標準洗濯）に合わせます。デリケートな衣類は洗濯表示に合ったコースを選びます。', '日常衣物将旋钮转到「표준세탁」（标准洗涤）。精细衣物请按洗标选择程序。', '日常衣物將旋鈕轉到「표준세탁」（標準洗滌）。精緻衣物請依洗標選擇行程。']],
      ['동작/일시정지 · START / PAUSE', ['동작/일시정지 버튼을 길게 눌러 세탁을 시작하세요. 세탁이 끝나면 문 잠금 표시가 꺼질 때까지 기다리세요.', 'Press and hold 동작/일시정지 (Start / Pause) to start. When the cycle ends, wait for the door-lock indicator to go out.', '「동작/일시정지」（スタート／一時停止）を長押しします。終了後はドアロック表示が消えるまでお待ちください。', '长按「동작/일시정지」（启动／暂停）。程序结束后，等待门锁灯熄灭。', '長按「동작/일시정지」（啟動／暫停）。行程結束後，等待門鎖燈熄滅。']],
    ],
    note:laundryHours,
  },
  {
    id:'dryer-2f', symbol:'dryer', title:['2층 복도 건조기','2F corridor dryer','2階廊下の乾燥機','2 楼走廊烘干机','2 樓走廊烘衣機'],
    visuals:[
      annotated('samsung-dryer','Samsung DV90TA040KE',['코스 다이얼에서 표준건조 선택','Select 표준건조 (Normal Dry) on the dial','ダイヤルで「표준건조」標準乾燥を選びます。','用旋钮选择「표준건조」标准烘干','用旋鈕選擇「표준건조」標準烘乾']),
      annotated('samsung-dryer-controls','Samsung DV90TA040KE',['전원과 동작/일시정지 버튼','Power and Start / Pause buttons','電源とスタート／一時停止ボタン','电源与启动／暂停按钮','電源與啟動／暫停按鈕']),
      manualArt('samsung-dryer','Samsung DV90TA040KE',['건조 코스 다이얼','Dryer cycle dial','乾燥コースダイヤル','烘干程序旋钮','烘乾行程旋鈕']),
      manualArt('samsung-dryer-controls','Samsung DV90TA040KE',['표시창과 조작 버튼','Display and operating buttons','表示部と操作ボタン','显示屏和操作按键','顯示幕與操作按鈕']),
    ],
    model:'Samsung DV90TA040KE · 9 kg',
    manuals:[['DV90TA040KE','https://www.samsung.com/sec/support/model/DV90TA040KE/']],
    controls:[
      [power, ['건조 가능한 옷만 넣고 문을 닫은 뒤 전원을 켜세요.', 'Load only dryer-safe items, close the door and switch the dryer on.', '乾燥機対応の衣類だけを入れ、ドアを閉めて電源を入れます。', '只放入可烘干的衣物，关门后开机。', '只放入可烘乾的衣物，關門後開機。']],
      ['표준건조 · NORMAL DRY', ['일상 세탁물은 표준건조를 선택하세요. 동작/일시정지를 눌러 작동하고, 종료 후 옷을 꺼내세요.', 'Select 표준건조 (Normal Dry) for everyday items. Press 동작/일시정지 (Start / Pause) and remove the load when the cycle ends.', '普段の洗濯物は「표준건조」を選び、「동작/일시정지」（スタート／一時停止）を押します。終了後に取り出します。', '日常衣物选择「표준건조」标准烘干，按「동작/일시정지」（启动／暂停），结束后取出。', '日常衣物選擇「표준건조」標準烘乾，按「동작/일시정지」（啟動／暫停），結束後取出。']],
    ],
    note:laundryHours,
  },
  {
    id:'washer-dryer', symbol:'laundry', title:['3·4층 세탁·건조 겸용','3F and 4F washer-dryer','3・4階の洗濯乾燥機','3、4 楼洗烘一体机','3、4 樓洗脫烘一體機'],
    visuals:[
      annotated('lg','LG FY9WTB',['코스 다이얼과 전원·시작 버튼','Cycle dial, Power and Start buttons','コースダイヤルと電源・スタートボタン','程序旋钮、电源与启动键','行程旋鈕、電源與啟動鍵']),
      manualArt('lg','LG FY9WTB',['세탁·건조기 조작부 전체','Full washer-dryer control panel','洗濯乾燥機の操作部全体','洗烘一体机控制面板','洗脫烘衣機控制面板']),
    ],
    model:'LG FY9WTB · Wash 9 kg / Dry 4.5 kg',
    manuals:[['FY9WTB','https://gscs-manual.lge.com/DFZ/MFL71995313/ko-kr/main.html?model=FY9WTB']],
    photo:{ id:'guide-laundry', marks:[[26,70]], caption:['301호 실제 사진 · 조리대 아래의 LG 세탁·건조기','Room 301 · LG washer-dryer underneath the counter','301号室の実物写真・調理台下のLG洗濯乾燥機','301 号房实拍 · 台面下方的 LG 洗烘一体机','301 號房實拍 · 檯面下方的 LG 洗脫烘一體機'] },
    controls:[
      [power, ['세탁물을 넣고 문을 닫으세요. 세제는 객실 싱크대 하부장에 있습니다. 세탁할 때 세제를 넣은 뒤 전원을 켜세요.', 'Load the drum and close the door. Detergent is in the cabinet below the room sink. Add it for washing, then switch on.', '洗濯物を入れてドアを閉めます。洗剤は客室の流し台下の収納にあります。洗濯時は洗剤を入れて電源を入れます。', '放入衣物并关门。洗涤剂在客房水槽下方柜内。洗衣时加洗涤剂后开机。', '放入衣物並關門。洗衣劑在客房水槽下方櫃內。洗衣時加洗衣劑後開機。']],
      ['표준 / 표준건조', ['세탁은 표준, 건조는 표준건조를 선택하세요. 옷의 건조 가능 여부를 확인해 주세요. 건조 한도는 4.5kg입니다.', 'Choose 표준 (Normal Wash) for washing or 표준건조 (Normal Dry) for drying. Check clothing care labels before drying. The drying limit is 4.5 kg.', '洗濯は「표준」、乾燥は「표준건조」を選びます。乾燥前に衣類の表示をご確認ください。乾燥容量は4.5kgです。', '洗涤选「표준」，烘干选「표준건조」。烘干前请查看洗标。烘干上限为 4.5 kg。', '洗滌選「표준」標準，烘乾選「표준건조」。烘乾前請查看洗標。烘乾上限為 4.5 kg。']],
      ['시작/일시정지 · START / PAUSE', ['시작/일시정지를 1초간 눌러 시작하세요. 종료 후 문 잠금 표시가 꺼질 때까지 기다리세요.', 'Hold 시작/일시정지 (Start / Pause) for 1 second to start. When the cycle ends, wait for the door-lock indicator to go out.', '「시작/일시정지」（スタート／一時停止）を1秒押します。終了後、ドアロック表示が消えるまでお待ちください。', '按住「시작/일시정지」（启动／暂停）1 秒。程序结束后，等待门锁灯熄灭。', '按住「시작/일시정지」（啟動／暫停）1 秒。行程結束後，等待門鎖燈熄滅。']],
    ],
    note:laundryHours,
  },
];
