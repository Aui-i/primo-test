# primo-test

## Install dependencies

```bash
npm install
```

## Run application

```bash
npm start
```

## Run unit tests

```bash
npm test
```

## Build

```bash
npm run build
```

## คำอธิบาย

ฟังก์ชัน merge() ทำหน้าที่รวมข้อมูลจาก 3 อาร์เรย์ให้เป็นอาร์เรย์เดียวที่เรียงจากน้อยไปมาก โดยไม่ใช้ sort()

- collection1 และ collection2 เรียงจากน้อย → มาก จึงอ่านจาก ต้นอาร์เรย์
- collection3 เรียงจากมาก → น้อย จึงต้องอ่านจาก ท้ายอาร์เรย์ เพื่อให้ได้ค่าจากน้อย → มาก

การทำงานมีดังนี้

1. สร้างตัวชี้ (pointer) สำหรับแต่ละอาร์เรย์ (i, j, k)
2. เปรียบเทียบค่าปัจจุบันของทั้ง 3 อาร์เรย์
3. เลือกค่าที่น้อยที่สุดใส่ลงใน result
4. เลื่อน pointer ของอาร์เรย์ที่นำค่ามา
5. ทำซ้ำจนข้อมูลทุกอาร์เรย์หมด

```mermaid
flowchart TD

A([Start]) --> B[Create empty result]
B --> C[Initialize i j and k]

C --> D{Elements remaining?}

D -- Yes --> E[Set candidate to Infinity]

E --> F{i in collection1?}
F -- Yes --> G[Compare candidate
with collection1]
F -- No --> H

G --> H

H{j in collection2?}
H -- Yes --> I[Compare candidate
with collection2]
H -- No --> J

I --> J

J{k in collection3?}
J -- Yes --> K[Compare candidate
with collection3]
J -- No --> L

K --> L

L{Candidate from collection1?}
L -- Yes --> M[Push value from collection1
and move i]
L -- No --> N

N{Candidate from collection2?}
N -- Yes --> O[Push value from collection2
and move j]
N -- No --> P[Push value from collection3
and move k]

M --> D
O --> D
P --> D

D -- No --> Q[Return result]
Q --> R([End])
```
