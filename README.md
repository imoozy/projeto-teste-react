# 🚀 MeuProjeto - Aplicação React Moderna

![React](https://img.shields.io/badge/React-18.x-61dafb?style=for-the-badge&logo=react)
![React Router](https://img.shields.io/badge/React_Router-6.x-CA4245?style=for-the-badge&logo=react-router)
![Status](https://img.shields.io/badge/Status-Completo-success?style=for-the-badge)

Uma aplicação web moderna e responsiva desenvolvida com React, apresentando uma interface elegante e funcional para exibição de produtos e formulário de contato.

## ✨ Funcionalidades

### 🏠 Página Home
- Hero section com gradiente moderno
- Seção de features com cards interativos
- Animações suaves e responsivas
- Contador dinâmico de estatísticas
- Call-to-action buttons

### 🛍️ Página de Produtos
- Grid responsivo de produtos
- Cards estilizados com informações detalhadas
- Sistema de avaliação com estrelas
- Adicionar novos produtos dinamicamente
- Remover produtos individualmente
- Preços formatados em Real (R$)
- Ícones customizados para cada produto

### 📧 Página de Contato
- Formulário completo com validação em tempo real
- Design split-screen moderno
- Validação de campos obrigatórios
- Validação de formato de email
- Mensagens de erro personalizadas
- Feedback visual de sucesso
- Informações de contato detalhadas
- Links para redes sociais

### 🧭 Menu de Navegação
- Navegação sticky no topo
- Menu hamburger responsivo para mobile
- Destaque da página ativa
- Animações suaves de transição
- Gradiente moderno

## 🎨 Design

- **Interface Moderna**: Gradientes vibrantes (roxo/azul)
- **Totalmente Responsivo**: Adapta-se a todos os tamanhos de tela
- **Animações CSS**: Transições e efeitos suaves
- **UX Intuitiva**: Navegação clara e feedback visual
- **Scrollbar Customizada**: Estilo personalizado

## 🛠️ Tecnologias Utilizadas

- **React** 18.x - Biblioteca JavaScript para interfaces
- **React Router DOM** - Roteamento entre páginas
- **CSS3** - Estilização moderna com Grid e Flexbox
- **Hooks** - useState, useEffect, useLocation, useNavigate
- **JavaScript ES6+** - Sintaxe moderna

## 📦 Instalação e Uso

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos para executar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/projeto-react.git
cd projeto-react
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo desenvolvimento:
```bash
npm start
```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador

### Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a versão otimizada para produção
- `npm test` - Executa os testes

## 📁 Estrutura do Projeto

```
projeto-react/
├── public/
│   ├── favicon.ico
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Menu.js
│   │   └── Menu.css
│   ├── pages/
│   │   ├── home.js
│   │   ├── home.css
│   │   ├── Produtos.js
│   │   ├── Produtos.css
│   │   ├── Contato.js
│   │   └── Contato.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Características Técnicas

### Componentes Reutilizáveis
- Menu de navegação com estado
- Cards de produtos dinâmicos
- Formulário com validação

### Gerenciamento de Estado
- useState para controle local
- Validação de formulários
- Estado de menu mobile

### Responsividade
- Mobile-first design
- Breakpoints em 768px
- Grid adaptativo
- Menu hamburger para mobile

### Validações
- Email format validation
- Required fields
- Minimum length
- Real-time error display

## 🚀 Melhorias Futuras

- [ ] Integração com backend/API
- [ ] Banco de dados para produtos
- [ ] Sistema de carrinho de compras
- [ ] Autenticação de usuários
- [ ] Dark mode toggle
- [ ] Internacionalização (i18n)
- [ ] Testes unitários e E2E
- [ ] PWA (Progressive Web App)

## 📸 Screenshots

### Desktop
![Home Page](https://via.placeholder.com/800x400/667eea/ffffff?text=Home+Page)
![Produtos](https://via.placeholder.com/800x400/764ba2/ffffff?text=Produtos)
![Contato](https://via.placeholder.com/800x400/667eea/ffffff?text=Contato)

### Mobile
![Mobile Menu](https://via.placeholder.com/300x500/667eea/ffffff?text=Mobile+Menu)

## 👤 Autor

**Laura**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

1. Fork o projeto
2. Crie sua branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!

Desenvolvido com ❤️ e React

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
