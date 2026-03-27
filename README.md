# Davi Barros — Portfolio

Portfolio pessoal construído com **Next.js 14**, **Tailwind CSS** e **Framer Motion**.

---

## 🚀 Rodando localmente

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no browser.

---

## ✏️ Personalizando

### Foto de perfil
Coloque sua foto em `/public/avatar.jpg`.
> Recomendado: 400×400 px ou maior, formato quadrado.

### Seus projetos
Edite o arquivo **`/data/projects.ts`** — cada objeto representa um card:

```ts
{
  id: 1,
  title: "Nome do Projeto",
  description: "Descrição curta.",
  image: "https://url-da-thumbnail.com/img.png",  // ou /public/projetos/img.png
  stack: ["React", "TypeScript"],
  liveUrl: "https://demo.com",      // deixe "" se não tiver demo
  githubUrl: "https://github.com/...",
  featured: true,                   // opcional: borda accent no card
}
```

### Links sociais
Em `components/Hero.tsx`, troque os `href` dos botões GitHub e LinkedIn:

```tsx
href="https://github.com/SEU_USUARIO"
href="https://linkedin.com/in/SEU_USUARIO"
```

### Bio e tags
Também em `Hero.tsx`, edite o texto da bio e as tags de área.

---

## ☁️ Deploy no Vercel

```bash
# 1. Instale a CLI do Vercel (se não tiver)
npm i -g vercel

# 2. Faça login
vercel login

# 3. Deploy
vercel
```

Ou conecte seu repositório GitHub diretamente no [vercel.com](https://vercel.com) e o deploy é automático a cada push.

> Após o deploy, atualize `metadataBase` em `app/layout.tsx` com sua URL real:
> ```ts
> metadataBase: new URL("https://davibarros.vercel.app"),
> ```

---

## 📁 Estrutura de pastas

```
portfolio/
├── app/
│   ├── globals.css        # estilos globais, variáveis CSS, scrollbar
│   ├── layout.tsx         # fonts, SEO metadata
│   └── page.tsx           # página principal
├── components/
│   ├── Hero.tsx            # seção hero (foto, nome, links sociais)
│   ├── ProjectCard.tsx     # card individual de projeto
│   ├── Projects.tsx        # grid de projetos
│   └── Footer.tsx          # rodapé
├── data/
│   └── projects.ts         # ← EDITE AQUI seus projetos
├── public/
│   └── avatar.jpg          # ← COLOQUE sua foto aqui
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```
