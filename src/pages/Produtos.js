import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMouse, faKeyboard, faHeadphones, faVideo, faDesktop, faSquare, faGamepad, faLaptop, faMobileAlt, faBolt, faBullseye, faRocket, faGem, faFire, faShoppingCart, faTrash, faStar, faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import './Produtos.css';

function Produtos(){
    const produtosIniciais = [
        { 
            id: 1, 
            nome: "Mouse Gamer RGB", 
            preco: 149.90, 
            icone: faMouse,
            descricao: "Mouse ergonômico com 7 botões programáveis",
            rating: 4.5
        },
        { 
            id: 2, 
            nome: "Teclado Mecânico", 
            preco: 299.90, 
            icone: faKeyboard,
            descricao: "Switches blue com iluminação RGB customizável",
            rating: 4.8
        },
        { 
            id: 3, 
            nome: "Headset Pro", 
            preco: 249.90, 
            icone: faHeadphones,
            descricao: "Som surround 7.1 com cancelamento de ruído",
            rating: 4.7
        },
        { 
            id: 4, 
            nome: "Webcam HD", 
            preco: 199.90, 
            icone: faVideo,
            descricao: "1080p 60fps com microfone integrado",
            rating: 4.3
        },
        { 
            id: 5, 
            nome: "Monitor 27\"", 
            preco: 899.90, 
            icone: faDesktop,
            descricao: "144Hz Full HD com suporte ajustável",
            rating: 4.9
        },
        { 
            id: 6, 
            nome: "Mousepad XL", 
            preco: 79.90, 
            icone: faSquare,
            descricao: "900x400mm com base antiderrapante",
            rating: 4.4
        }
    ];

    const [produtos, setProdutos] = useState(produtosIniciais);
    const [novoProd, setNovoProd] = useState("");
    const [novoPreco, setNovoPreco] = useState("");

    function adicionarProduto(){
        if (novoProd.trim() === "" || novoPreco.trim() === "") {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        const icones = [faGamepad, faLaptop, faMobileAlt, faBolt, faBullseye, faRocket, faGem, faFire];
        const iconeAleatorio = icones[Math.floor(Math.random() * icones.length)];

        const novoProduto = {
            id: produtos.length + 1,
            nome: novoProd,
            preco: parseFloat(novoPreco),
            icone: iconeAleatorio,
            descricao: "Produto adicionado por você",
            rating: (Math.random() * 1.5 + 3.5).toFixed(1)
        };

        setProdutos([...produtos, novoProduto]);
        setNovoProd("");
        setNovoPreco("");
    }

    function removerProduto(id) {
        setProdutos(produtos.filter(produto => produto.id !== id));
    }

    function renderStars(rating) {
        const stars = Math.floor(rating);
        return Array(stars).fill(0).map((_, i) => (
            <FontAwesomeIcon key={i} icon={faStar} />
        ));
    }

    return (
        <div className="produtos-container">
            <div className="produtos-header">
                <h1 className="produtos-title">Nossos Produtos</h1>
                <p className="produtos-subtitle">Tecnologia de ponta com os melhores preços</p>
            </div>

            <div className="add-product-section">
                <h3 className="add-product-title">Adicionar Novo Produto</h3>
                <div className="input-group">
                    <input 
                        type="text" 
                        value={novoProd} 
                        onChange={(e) => setNovoProd(e.target.value)} 
                        placeholder="Nome do produto" 
                        className="input-field"
                    />
                    <input 
                        type="number" 
                        value={novoPreco} 
                        onChange={(e) => setNovoPreco(e.target.value)} 
                        placeholder="Preço (R$)" 
                        className="input-field"
                        step="0.01"
                        min="0"
                    />
                    <button onClick={adicionarProduto} className="add-button">
                        Adicionar
                    </button>
                </div>
            </div>

            {produtos.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">
                        <FontAwesomeIcon icon={faBoxOpen} />
                    </div>
                    <h3>Nenhum produto disponível</h3>
                    <p>Adicione produtos usando o formulário acima</p>
                </div>
            ) : (
                <div className="produtos-grid">
                    {produtos.map((produto) => (
                        <div key={produto.id} className="produto-card">
                            <div className="produto-image">
                                <FontAwesomeIcon icon={produto.icone} />
                            </div>
                            <div className="produto-content">
                                <h3 className="produto-name">{produto.nome}</h3>
                                <div className="produto-price">
                                    R$ {produto.preco.toFixed(2)}
                                </div>
                                <p className="produto-description">{produto.descricao}</p>
                                <div className="produto-rating">
                                    <span className="stars">{renderStars(produto.rating)}</span>
                                    <span className="rating-text">({produto.rating})</span>
                                </div>
                                <div className="produto-actions">
                                    <button className="btn-comprar">
                                        <FontAwesomeIcon icon={faShoppingCart} /> Comprar
                                    </button>
                                    <button 
                                        className="btn-remover" 
                                        onClick={() => removerProduto(produto.id)}
                                        title="Remover produto"
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Produtos;