# 🚀 TecBoard

Uma aplicação React para criação e organização de eventos de tecnologia por tema.

O projeto permite visualizar eventos agrupados por categorias como Front-end, Back-end, DevOps, Inteligência Artificial, Data Science e Cloud, além de possibilitar a criação dinâmica de novos eventos através de um formulário.

---

## 🖼️ Preview

<img src="./public/preview.png" alt="Preview do projeto" width="100%"/>

---

## 🧠 Funcionalidades

✔️ Listagem de eventos organizados por tema  
✔️ Agrupamento automático por categoria  
✔️ Criação dinâmica de novos eventos  
✔️ Formulário com validação  
✔️ Interface moderna e responsiva  
✔️ Estrutura baseada em componentes reutilizáveis  

---

## 🏗️ Estrutura do Projeto

```
src/
 ├── components/
 │    ├── Banner
 │    ├── Botao
 │    ├── CampoForm
 │    ├── CampoInput
 │    ├── CardEvento
 │    ├── FormEvent
 │    ├── Label
 │    ├── Lista
 │    └── Tema
 │
 ├── App.jsx
 └── main.jsx
```

---

## ⚙️ Tecnologias Utilizadas

- ⚛️ React
- ⚡ Vite
- 🎨 CSS
- 🧩 Componentização
- 📦 useState para gerenciamento de estado

---

## 📚 Conceitos Aplicados

- Renderização dinâmica com `.map()`
- Uso de `key` em listas
- Manipulação de formulários com `FormData`
- Elevação de estado (Lifting State Up)
- Filtragem de dados com `.filter()`
- Organização modular de componentes

---

## 🚀 Como Executar o Projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/tecboard.git

# Acesse a pasta
cd tecboard

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

---

## ✨ Melhorias Futuras

- Persistência com LocalStorage
- Integração com API
- Sistema de edição de eventos
- Sistema de exclusão
- Deploy em produção

---

## 👨‍💻 Autor

Desenvolvido por **Diego Mendes**  
📍 Fortaleza - CE  
🎓 Engenharia da Computação  

---

## 📄 Licença

Este projeto está sob a licença MIT.
