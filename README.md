# Есүс Христ мэндэллээ

React + Vite дээр бүтээсэн, Монгол хэл дээрх Христийн мэндэлсний тухай нэг нүүрт веб сайт.

## Ажиллуулах

Node.js суулгасан Terminal дээр төслийн хавтас руу орж:

```bash
npm install
npm run dev
```

Terminal дээр гарч ирэх `http://localhost:5173` хаягийг browser-оор нээнэ.

## Build шалгах

```bash
npm run build
```

## Netlify-д байршуулах

1. Төслийг GitHub руу шинэ repository болгон push хийнэ.
2. Netlify → Add new project → Import an existing project гэж сонгоно.
3. GitHub repository-гоо холбоно.
4. Build command: `npm run build`
5. Publish directory: `dist`

`netlify.toml` тохиргоо файлд урьдчилан бэлэн байгаа.

## Агуулгын тухай

Сайт дахь Библийн эшлэл, үйл явдлын ишлэлүүдийг Лук 1–2, Матай 1–2, Исаиа 9, Иохан 3-аас авсан. Нийтэд түгээхээсээ өмнө өөрийн ашигладаг Монгол Библийн орчуулгатай тулгаж, эшлэлийн үг хэллэгийг баталгаажуулаарай.

## Текст болон загвар өөрчлөх

- Үндсэн агуулга: `src/main.jsx`
- Өнгө, фонт, байрлал: `src/style.css`
