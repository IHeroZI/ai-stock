import { makeAutoObservable } from "mobx";

// ✅ MobX Store แบบง่าย — ใช้ makeAutoObservable
// makeAutoObservable จะทำให้:
//   - properties → observable (ติดตามการเปลี่ยนแปลง)
//   - methods → action (เปลี่ยนค่า state)
//   - getters → computed (คำนวณจาก state อัตโนมัติ)

class CounterStore {
  count = 0;

  constructor() {
    makeAutoObservable(this);
  }

  // 🔹 Actions — ฟังก์ชันที่เปลี่ยนค่า state
  increment() {
    this.count += 1;
  }

  decrement() {
    this.count -= 1;
  }

  reset() {
    this.count = 0;
  }

  incrementBy(amount: number) {
    this.count += amount;
  }

  // 🔹 Computed — ค่าที่คำนวณจาก state อัตโนมัติ
  get doubleCount() {
    return this.count * 2;
  }

  get isPositive() {
    return this.count > 0;
  }
}

// สร้าง instance เดียว (Singleton) เพื่อใช้ทั้ง app
export const counterStore = new CounterStore();
