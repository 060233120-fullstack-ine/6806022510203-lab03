// รายการอุปกรณ์ทั้งหมด
//
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
//
interface Equipment {
  id: number;
  name: string;
}

interface ListProps {
  items: Equipment[];
}

export function EquipmentList({ items }: ListProps) {
  return (
    <ul>
      {items.map((it) => {
        return (
          <li key={it.id}>
            {it.name}
          </li>
        );
      })}
    </ul>
  );
}

// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow