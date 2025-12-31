import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck, faGem, faShieldAlt, faHeadset, faUsers, faBox, faChartLine } from '@fortawesome/free-solid-svg-icons';
import './home.css';

function Home() {
    const [contador, setContador] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        console.log("Página Home carregada!")
    }, []);
    
    return (
        <div className="home-container">
            <section className="hero-section">
                <h1 className="hero-title">Bem-vindo ao MeuProjeto</h1>
                <p className="hero-subtitle">Inovação e Qualidade em Cada Detalhe</p>
                <p className="hero-description">
                    Descubra nossa coleção exclusiva de produtos tecnológicos selecionados 
                    especialmente para você. Qualidade premium, preços competitivos.
                </p>
                <div>
                    <button className="cta-button" onClick={() => navigate('/produtos')}>
                        Ver Produtos
                    </button>
                    <button className="cta-button secondary" onClick={() => navigate('/contatos')}>
                        Entre em Contato
                    </button>
                </div>
            </section>

            <section className="features-section">
                <h2 className="section-title">Por Que Escolher-nos?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FontAwesomeIcon icon={faTruck} />
                        </div>
                        <h3 className="feature-title">Entrega Rápida</h3>
                        <p className="feature-description">
                            Receba seus produtos em até 48h com nossa logística otimizada.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FontAwesomeIcon icon={faGem} />
                        </div>
                        <h3 className="feature-title">Qualidade Premium</h3>
                        <p className="feature-description">
                            Produtos selecionados com rigoroso controle de qualidade.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FontAwesomeIcon icon={faShieldAlt} />
                        </div>
                        <h3 className="feature-title">Compra Segura</h3>
                        <p className="feature-description">
                            Suas informações protegidas com criptografia de ponta.
                        </p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FontAwesomeIcon icon={faHeadset} />
                        </div>
                        <h3 className="feature-title">Suporte 24/7</h3>
                        <p className="feature-description">
                            Atendimento sempre disponível para ajudar você.
                        </p>
                    </div>
                </div>
            </section>

            <section className="stats-section">
                <h2 className="section-title">Nossos Números</h2>
                <div className="stats-grid">
                    <div className="stat-card">
                        <FontAwesomeIcon icon={faUsers} className="stat-icon" />
                        <div className="stat-number">{contador}+</div>
                        <div className="stat-label">Clientes Satisfeitos</div>
                    </div>
                    <div className="stat-card">
                        <FontAwesomeIcon icon={faBox} className="stat-icon" />
                        <div className="stat-number">500+</div>
                        <div className="stat-label">Produtos Disponíveis</div>
                    </div>
                    <div className="stat-card">
                        <FontAwesomeIcon icon={faChartLine} className="stat-icon" />
                        <div className="stat-number">99%</div>
                        <div className="stat-label">Taxa de Satisfação</div>
                    </div>
                </div>
                <button 
                    className="cta-button" 
                    style={{marginTop: '2rem'}}
                    onClick={() => setContador(contador + 1000)}
                >
                    Aumentar Contador
                </button>
            </section>
        </div>
    );
}

export default Home;