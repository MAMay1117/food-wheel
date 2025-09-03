import { useState } from "react";
import "./App.css";

function App() {
  const grainOptions = [
  { name: "南瓜燕麥", emoji: "🎃" },
  { name: "蕎麥麵", emoji: "🍜"},
  { name: "五穀飯", emoji: "🍚"},
  { name: "糙米飯", emoji: "🍙"},
  { name: "地瓜粥", emoji: "🍠"},
  { name: "玉米粥", emoji: "🌽"},
  { name: "芋頭米粉", emoji: "🍜"},
  { name: "馬鈴薯", emoji: "🥔" },
];
  const dairyOptions = [
  { name: "牛奶", emoji: "🥛" },
  { name: "優格", emoji: "🍶" },
  { name: "優酪乳", emoji: "🧃" },
  { name: "起司片", emoji: "🧀" },
  { name: "乳酪絲", emoji: "🧀" },
  { name: "奶粉", emoji: "🍼" },
  { name: "乳酪", emoji: "🧈" }
];
  const proteinOptions = [
  { name: "雞胸肉", emoji: "🍗" },
  { name: "豆腐", emoji: "🧈" },
  { name: "豆干", emoji: "🫘" },
  { name: "魚", emoji: "🐟" },
  { name: "鮭魚", emoji: "🐠" },
  { name: "蛋", emoji: "🥚" },
  { name: "毛豆", emoji: "🌱" },
  { name: "黑豆", emoji: "⚫" },
  { name: "黃豆", emoji: "🟡" },
  { name: "豬肉", emoji: "🥩" },
  { name: "水產", emoji: "🦐" },
  { name: "內臟", emoji: "🍖" },
  { name: "麵筋泡", emoji: "🫓" }
];
  const veggieOptions = [
  { name: "花椰菜", emoji: "🥦" },
  { name: "紅蘿蔔", emoji: "🥕" },
  { name: "菠菜", emoji: "🌿" },
  { name: "空心菜", emoji: "🥬" },
  { name: "莧菜", emoji: "🥬" },
  { name: "菇", emoji: "🍄" },
  { name: "瓜", emoji: "🥒" },
  { name: "海帶", emoji: "🌊" },
  { name: "紫菜", emoji: "🍘" },
  { name: "藻類", emoji: "🟢" }
];
  const fruitOptions = [
  { name: "香蕉", emoji: "🍌" },
  { name: "芭樂", emoji: "🍈" },
  { name: "蘋果", emoji: "🍎" },
  { name: "葡萄", emoji: "🍇" },
  { name: "木瓜", emoji: "🍊" },
  { name: "梨子", emoji: "🍐" },
  { name: "火龍果", emoji: "🟣" },
  { name: "芒果", emoji: "🥭" }
];
  const fatOptions = [
  { name: "橄欖油", emoji: "🫒" },
  { name: "核桃", emoji: "🌰" },
  { name: "花生", emoji: "🥜" },
  { name: "芝麻", emoji: "⚪" },
  { name: "亞麻仁粉", emoji: "🔶" },
  { name: "瓜子", emoji: "🌻" },
  { name: "腰果", emoji: "🥥" },
  { name: "杏仁", emoji: "🌰" }
];
  const cookOptions = [
  { name: "炒", emoji: "🍳" },
  { name: "滷", emoji: "🍲" },
  { name: "煎", emoji: "🔥" },
  { name: "蒸", emoji: "♨️" },
  { name: "煮湯", emoji: "🥣" },
  { name: "紅燒", emoji: "🍛" },
  { name: "涼拌", emoji: "🥗" },
  { name: "烤", emoji: "🔥" }
];

  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false); // 🔥 加這行來處理動畫狀態

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const handleSpin = () => {
    setSelected(null);     // 先清空選項
    setLoading(true);      // 顯示轉動動畫

    setTimeout(() => {
      setSelected({
        grain: getRandom(grainOptions),
        dairy: getRandom(dairyOptions),
        protein: getRandom(proteinOptions),
        veggie: getRandom(veggieOptions),
        fruit: getRandom(fruitOptions),
        fat: getRandom(fatOptions),
        cook: getRandom(cookOptions),
      });
      setLoading(false);  // 停止動畫
    }, 2000);
  };

  return (
    <div className="App">
      <h1>🎯 食品轉盤建議｜銀髮族健康</h1>

      <button onClick={handleSpin} style={{ padding: "10px", borderRadius: "8px", backgroundColor: "#ffb6c1" }}>
        🎲 點我開始抽取食材！
      </button>

      {loading && (
  <div style={{ marginTop: "20px", fontSize: "20px" }}>
    🌀 正在轉動食材中，請稍候...
    <div style={{ fontSize: "40px", animation: "spin 1s linear infinite" }}>🍽️</div>
  </div>
)}

      {!loading && selected && (
        <div style={{ marginTop: "20px", fontSize: "22px", textAlign: "center" }}>
          <h2>🍽️ 今日主菜</h2>
          <p>
            {selected.protein.emoji} {selected.protein.name} {selected.protein.amount} + 
            {selected.cook.emoji} {selected.cook.name}
          </p>

          <h2>📋 其他配置食材</h2>
          <p>🍚 全穀類：{selected.grain.emoji} {selected.grain.name}</p>
          <p>🧀 乳品類別：{selected.dairy.emoji} {selected.dairy.name}</p>
          <p>🥬 蔬菜類：{selected.veggie.emoji} {selected.veggie.name}</p>
          <p>🍎 水果類：{selected.fruit.emoji} {selected.fruit.name}</p>
          <p>🥜 油脂與堅果：{selected.fat.emoji} {selected.fat.name}</p>
        </div>
      )}
    </div>
  );
}

export default App;


